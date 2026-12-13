"use client";

import { useEffect, useRef, useState } from "react";
import { BLOCKED, retrieve, rewrite, type Chunk } from "@/lib/kb";

const SUGGESTIONS = [
  "What has he built?",
  "What AI has he shipped to production?",
  "Does he work with Python and FastAPI?",
];

type Result = { text: string; sources: Chunk[]; handoff: boolean };

function run(q: string): Result {
  if (BLOCKED.test(q)) {
    return {
      text: "That's personal information, so I won't answer it here. Email Harshit directly if you need it for a contract.",
      sources: [],
      handoff: true,
    };
  }
  const hits = retrieve(rewrite(q));
  const top = hits[0];
  if (!top || top.score < 2) {
    return {
      text: "That's outside what this page covers, so rather than guess I'll hand you to Harshit — email works best. You can also ask about his projects, tech stack, AI work, mobile apps or experience.",
      sources: [],
      handoff: true,
    };
  }
  const picked = [top];
  const second = hits[1];
  if (second && second.score >= Math.max(2, top.score * 0.6) && second.chunk.href !== top.chunk.href) {
    picked.push(second);
  }
  return { text: picked.map((p) => p.chunk.answer).join(" "), sources: picked.map((p) => p.chunk), handoff: false };
}

export default function Ask() {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [typed, setTyped] = useState("");
  const timers = useRef<number[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const ask = (question: string) => {
    const query = question.trim();
    if (!query) {
      inputRef.current?.focus();
      return;
    }
    clear();
    setQ(query);
    const r = run(query);
    setResult(r);
    setTyped("");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false);
      setTyped(r.text);
      return;
    }
    setLoading(true);
    const THINK_MS = 900;
    timers.current.push(window.setTimeout(() => setLoading(false), THINK_MS));
    const words = r.text.split(" ");
    words.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setTyped(words.slice(0, i + 1).join(" ")), THINK_MS + i * 28));
    });
  };

  const finished = !!result && !loading && typed.length >= result.text.length;

  return (
    <div className="ask" aria-label="Ask about Harshit's work">
      <div className="ask-head">
        <span className="ask-dot" aria-hidden />
        <span>Ask about my work</span>
      </div>

      <form
        className="ask-form"
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-input"
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. Has he built RAG in production?"
          autoComplete="off"
          maxLength={160}
        />
        <button type="submit" disabled={loading}>
          Ask
        </button>
      </form>

      <div className="ask-chips">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" onClick={() => ask(s)} disabled={loading}>
            {s}
          </button>
        ))}
      </div>

      <div className="ask-out" aria-live="polite" aria-busy={loading}>
        {!result && <p className="ask-empty">Pick a question above or type your own.</p>}
        {loading && (
          <div className="loader" role="status">
            <span />
            <span />
            <span />
            <span className="sr-only">Thinking…</span>
          </div>
        )}
        {result && !loading && (
          <>
            <p className={`ask-answer${result.handoff ? " is-handoff" : ""}`}>
              {typed}
              {!finished && <span className="caret" aria-hidden />}
            </p>
            {finished && (
              <div className="ask-cites">
                {result.sources.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    onClick={() => {
                      // re-open the same project if its link is clicked twice
                      if (window.location.hash === s.href) window.dispatchEvent(new HashChangeEvent("hashchange"));
                    }}
                  >
                    {s.source} →
                  </a>
                ))}
                {result.handoff && <a href="#contact">Email Harshit →</a>}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
