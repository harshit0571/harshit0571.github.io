"use client";

import { useEffect, useRef, useState } from "react";
import Cover from "@/components/Cover";
import { projects, type Category, type Project } from "@/lib/content";

const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI & LLM" },
  { id: "fullstack", label: "Full-stack" },
  { id: "mobile", label: "Mobile" },
];

const CAT_LABEL: Record<Category, string> = { ai: "AI", fullstack: "Full-stack", mobile: "Mobile" };

function Media({ p }: { p: Project }) {
  return (
    <div className="media">
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={`${p.name} product screenshot`} width={760} height={727} loading="lazy" decoding="async" />
      ) : (
        <Cover kind={p.cover} bg={p.bg} />
      )}
      {p.logo && (
        <span className="media-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.logo} alt="" width={28} height={28} decoding="async" />
        </span>
      )}
      {p.metric && (
        <span className="media-metric">
          <b>{p.metric.v}</b> {p.metric.l}
        </span>
      )}
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const list = filter === "all" ? projects : projects.filter((p) => p.cats.includes(filter));
  const count = (id: "all" | Category) => (id === "all" ? projects.length : projects.filter((p) => p.cats.includes(id)).length);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // deep link: #work-<id> opens that project
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#work-(.+)$/);
      const p = m && projects.find((x) => x.id === m[1]);
      if (p) {
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        setOpen(p);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            className={filter === f.id ? "on" : ""}
            onClick={() => setFilter(f.id)}
          >
            {f.label} <span>{count(f.id)}</span>
          </button>
        ))}
      </div>

      <div className="grid">
        {list.map((p) => (
          <article key={p.id} id={`work-${p.id}`} className="pcard">
            <button className="pcard-hit" onClick={() => setOpen(p)} aria-label={`Open ${p.name} details`} />
            <Media p={p} />
            <div className="pcard-body">
              <div className="pcard-meta">
                <span>{p.context}</span>
                {p.year && <span>{p.year}</span>}
              </div>
              <h3>{p.name}</h3>
              <p className="pcard-tag">{p.tagline}</p>
              <div className="pcard-foot">
                <ul className="cats">
                  {p.cats.map((c) => (
                    <li key={c} className={`cat-${c}`}>
                      {CAT_LABEL[c]}
                    </li>
                  ))}
                </ul>
                <span className="arrow-btn" aria-hidden>
                  →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="modal"
        onClose={() => {
          setOpen(null);
          if (window.location.hash.startsWith("#work-")) history.replaceState(null, "", "#work");
        }}
        onClick={(e) => {
          if (e.target === dialog.current) setOpen(null);
        }}
      >
        {open && (
          <div className="modal-inner">
            <button className="modal-close" onClick={() => setOpen(null)} aria-label="Close">
              ✕
            </button>
            <Media p={open} />
            <div className="modal-body">
              <div className="pcard-meta">
                <span>{open.context}</span>
                {open.year && <span>{open.year}</span>}
              </div>
              <h3>{open.name}</h3>
              <p className="pcard-tag">{open.tagline}</p>
              <p className="modal-blurb">{open.blurb}</p>
              <h4>What I built</h4>
              <ul className="modal-list">
                {open.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="chips">
                {open.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {open.link && (
                <a className="btn btn-ink" href={open.link.href} target="_blank" rel="noreferrer">
                  {open.link.label} ↗
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
