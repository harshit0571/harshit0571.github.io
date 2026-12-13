"use client";

import { useEffect, useRef, useState } from "react";
import { BLOCKED, retrieve, rewrite, type Chunk } from "@/lib/kb";

const NODES = ["guard", "rewrite", "route", "retrieve", "grade", "generate"] as const;

const SUGGESTIONS = [
  "What has he built?",
  "What AI has he shipped to production?",
  "Can he build our mobile app?",
  "Does he work with Python and FastAPI?",
  "What's his biggest result?",
];

type Result = {
  text: string;
  sources: Chunk[];
  handoff: boolean;
  trace: string[];
};

function run(q: string): Result {
  if (BLOCKED.test(q)) {
    return {
      text: "That's personal information, so the guard stops it here. Email him directly if you need it for a contract.",
      sources: [],
      handoff: true,
      trace: ["blocked", "—", "—", "—", "—", "handoff"],
    };
  }
  const tokens = rewrite(q);
  const hits = retrieve(tokens);
  const top = hits[0];
  if (!top || top.score < 2) {
    return {
      text: "That's outside what this page covers, so rather than guess I'll hand you to Harshit — email works best. You can also ask about his projects, tech stack, AI work, mobile apps or experience.",
      sources: [],
      handoff: true,
      trace: [
        "ok",
        tokens.slice(0, 4).join(" · ") || "—",
        "portfolio",
        `${hits.length} chunk${hits.length === 1 ? "" : "s"}`,
        `low (${top?.score ?? 0}) → handoff`,
        "handoff",
      ],
    };
  }
  const picked = [top];
  const second = hits[1];
  if (second && second.score >= Math.max(2, top.score * 0.6) && second.chunk.href !== top.chunk.href) {
    picked.push(second);
  }
  return {
    text: picked.map((p) => p.chunk.answer).join(" "),
    sources: picked.map((p) => p.chunk),
    handoff: false,
    trace: [
      "ok",
      tokens.slice(0, 4).join(" · "),
      "portfolio",
      `${hits.length} chunk${hits.length === 1 ? "" : "s"}`,
      `score ${top.score} ✓`,
      `${picked.length} cited`,
    ],
  };
}

export default function Ask() {
  const [q, setQ] = useState("");
  const [step, setStep] = useState(-1); // index of the node currently lit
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(NODES.length);
      setTyped(r.text);
      return;
    }
    const STEP_MS = 260;
    NODES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setStep(i), i * STEP_MS));
    });
    const start = NODES.length * STEP_MS;
    timers.current.push(window.setTimeout(() => setStep(NODES.length), start));
    const words = r.text.split(" ");
    words.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => setTyped(words.slice(0, i + 1).join(" ")), start + i * 28),
      );
    });
  };

  const done = step >= NODES.length;
  const running = step >= 0 && !done;

  return (
    <div className="ask" aria-label="Ask about Harshit's work">
      <div className="ask-head">
        <span className="ask-dot" aria-hidden />
        <span>Ask about my work</span>
        <span className="ask-meta">retrieval over this page · runs in your browser</span>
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
        <button type="submit" disabled={running}>
          Ask
        </button>
      </form>

      <div className="ask-chips">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" onClick={() => ask(s)} disabled={running}>
            {s}
          </button>
        ))}
      </div>

      <ol className="graph" aria-label="Pipeline steps">
        {NODES.map((n, i) => {
          const state = step < 0 ? "idle" : i < step || done ? "past" : i === step ? "live" : "idle";
          const halted = result?.handoff && done && i >= (result.trace[0] === "blocked" ? 1 : 5);
          return (
            <li key={n} className={`node ${state}${halted ? " halted" : ""}`}>
              <span className="node-name">{n}</span>
              <span className="node-trace">{result && (i < step || done) ? result.trace[i] : " "}</span>
            </li>
          );
        })}
      </ol>

      <div className="ask-out" aria-live="polite">
        {!result && (
          <p className="ask-empty">
            Pick a question or type your own. Each one runs through the same six steps as the
            production assistant I built for VendHub.
          </p>
        )}
        {result && (
          <>
            <p className={`ask-answer${result.handoff ? " is-handoff" : ""}`}>
              {typed}
              {!done || typed.length < result.text.length ? <span className="caret" aria-hidden /> : null}
            </p>
            {done && typed.length >= result.text.length && (
              <div className="ask-cites">
                {result.sources.map((s, i) => (
                  <a key={s.id} href={s.href}>
                    [{i + 1}] {s.source}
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
