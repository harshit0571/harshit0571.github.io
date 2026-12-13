import Ask from "@/components/Ask";
import Work from "@/components/Work";
import { achievements, education, experience, profile, receipts, services, stack } from "@/lib/content";

function Asterisk({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden>
      <g stroke={color} strokeWidth="5" strokeLinecap="round">
        <line x1="20" y1="3" x2="20" y2="37" />
        <line x1="5" y1="11" x2="35" y2="29" />
        <line x1="5" y1="29" x2="35" y2="11" />
      </g>
    </svg>
  );
}

function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 60" aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M4 40 C20 10 34 52 50 30 S78 6 90 26 S104 44 112 20" />
      <path d="M102 16 L113 19 L110 30" />
    </svg>
  );
}

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const SERVICE_ICONS = [
  <svg key="a" viewBox="0 0 24 24" {...ICON}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h.01M12 10h.01M16 10h.01" strokeWidth={3} /></svg>,
  <svg key="b" viewBox="0 0 24 24" {...ICON}><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>,
  <svg key="c" viewBox="0 0 24 24" {...ICON}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M9 9l-2 1.5L9 12M15 9l2 1.5-2 1.5" /></svg>,
  <svg key="d" viewBox="0 0 24 24" {...ICON}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>,
];
const SERVICE_COLORS = ["sun", "sky", "tomato", "mint"];
const STACK_COLORS = ["sun", "sky", "tomato", "mint"];

export default function Page() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="top">
        <div className="wrap top-inner">
          <a href="#hero" className="brand" aria-label="Harshit Chadha, back to top">
            <Asterisk className="brand-star" color="var(--tomato)" />
            <span>
              Full-stack &amp;
              <br />
              AI engineer
            </span>
          </a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="pill" href={`mailto:${profile.email}`}>
            Let&apos;s talk
          </a>
        </div>
      </header>

      <main id="main">
        {/* ---------------- HERO ---------------- */}
        <section id="hero" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hello">Hello!</p>
              <h1 className="name">
                I&apos;m Harshit
                <br />
                Chadha
              </h1>
              <Asterisk className="hero-star" color="var(--cobalt)" />
              <p className="marker">I build AI products that ship &amp; scale.</p>
              <p className="lede">{profile.summary}</p>
              <div className="hero-meta">
                <span className="globe" aria-hidden>
                  🌐
                </span>
                <span>
                  Based in India
                  <br />
                  Working worldwide · {profile.title}
                </span>
              </div>
              <div className="cta-row">
                <a className="btn btn-ink" href={`mailto:${profile.email}`}>
                  Start a project →
                </a>
                <a className="btn btn-line" href="#work">
                  See my work
                </a>
              </div>
            </div>

            <div className="hero-art">
              <svg className="blob" viewBox="0 0 500 500" aria-hidden>
                <path
                  fill="var(--sun)"
                  d="M421 97c47 54 63 135 41 207-22 73-82 137-157 162-75 26-165 13-224-36C22 381-6 292 12 213 30 134 95 66 171 41c77-25 203 2 250 56Z"
                />
              </svg>
              <div className="dots" aria-hidden />
              <span className="sticker sticker-round" aria-hidden>
                Ships
                <br />
                with
                <br />
                purpose ☺
              </span>
              <span className="sticker sticker-badge">
                AI is my
                <br />
                superpower ⚡
              </span>
              <span className="sticker sticker-gmv">
                <b>$1M+</b>
                monthly GMV
              </span>
              <div className="ask-wrap">
                <Ask />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- WHAT I DO ---------------- */}
        <section className="what" aria-labelledby="what-h">
          <div className="wrap what-grid">
            <h2 id="what-h" className="what-title">
              What
              <br />I do
              <span className="underline" aria-hidden />
            </h2>
            <ul className="what-list">
              {services.map((s, i) => (
                <li key={s.name}>
                  <span className={`icon bg-${SERVICE_COLORS[i]}`} aria-hidden>
                    {SERVICE_ICONS[i]}
                  </span>
                  <strong>{s.name}</strong>
                  <span>{s.v}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- TICKER ---------------- */}
        <div className="ticker" aria-hidden>
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <span key={k}>
                {profile.rotating.concat(["LangGraph", "FastAPI", "Supabase", "AWS"]).map((t) => (
                  <span key={t + k} className="ticker-item">
                    {t} <Asterisk className="ticker-star" color="var(--sun)" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- WORK ---------------- */}
        <section id="work" className="work">
          <div className="wrap">
            <div className="work-head">
              <span className="seal" aria-hidden>
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path id="c" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                  </defs>
                  <circle cx="60" cy="60" r="58" fill="var(--tomato)" />
                  <text fontSize="13" fontWeight="700" fill="#fff" letterSpacing="2.5">
                    <textPath href="#c">GOOD CODE • GOOD BUSINESS •</textPath>
                  </text>
                  <text x="60" y="72" textAnchor="middle" fontSize="34" fill="#fff">
                    ♥
                  </text>
                </svg>
              </span>
              <h2 className="h-poster">
                Selected work <span className="lines" aria-hidden />
              </h2>
              <span className="note-tag">A few projects I&apos;m proud of</span>
            </div>
            <Work />
          </div>
        </section>

        {/* ---------------- RESULTS ---------------- */}
        <section className="results" aria-label="Results">
          <div className="wrap results-grid">
            {receipts.map((r, i) => (
              <div key={r.value} className={`result bg-${["sun", "tomato", "mint", "lilac"][i]}`}>
                <b>{r.value}</b>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- EXPERIENCE ---------------- */}
        <section id="experience" className="section">
          <div className="wrap">
            <h2 className="h-poster">
              Experience <Squiggle className="h-doodle" />
            </h2>
            <div className="jobs">
              {experience.map((e) => (
                <article key={e.company} className="job">
                  <div className="job-side">
                    <span className="job-period">{e.period}</span>
                    <h3 className="job-company">{e.company}</h3>
                    {e.ladder && (
                      <p className="ladder" aria-label={`Promoted from ${e.ladder[0]} to ${e.ladder[1]}`}>
                        <span>{e.ladder[0]}</span>
                        <span className="ladder-arrow" aria-hidden>
                          ⟶
                        </span>
                        <span className="now">{e.ladder[1]}</span>
                      </p>
                    )}
                  </div>
                  <div className="job-main">
                    <h4>{e.role}</h4>
                    <p className="job-note">{e.note}</p>
                    <dl className="job-points">
                      {e.points.map((p) => (
                        <div key={p.k}>
                          <dt>{p.k}</dt>
                          <dd>{p.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- STACK ---------------- */}
        <section id="stack" className="section stack-band">
          <div className="wrap">
            <h2 className="h-poster">
              Tech stack <Asterisk className="h-star" color="var(--cobalt)" />
            </h2>
            <div className="stack-grid">
              {stack.map((g, i) => (
                <div key={g.id} className="stack-card">
                  <span className={`stack-dot bg-${STACK_COLORS[i]}`} aria-hidden />
                  <h3>{g.name}</h3>
                  <p>{g.note}</p>
                  <ul className="chips">
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- AWARDS + EDUCATION ---------------- */}
        <section id="education" className="section">
          <div className="wrap awards-grid">
            <div>
              <h2 className="h-poster h-sm">Wins &amp; community</h2>
              <ul className="awards">
                {achievements.map((a, i) => (
                  <li key={a.l} className={`award tilt-${i % 4}`}>
                    <b>{a.v}</b>
                    <span>{a.l}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h-poster h-sm">Education</h2>
              <ul className="edu">
                {education.map((e) => (
                  <li key={e.school}>
                    <div>
                      <h3>{e.school}</h3>
                      <p>
                        {e.detail} · {e.period}
                      </p>
                    </div>
                    <span className="edu-score">{e.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id="contact" className="contact">
          <div className="contact-left">
            <div className="contact-left-inner">
              <h2 className="h-poster h-xl">Let&apos;s create</h2>
              <p className="script-big">something great!</p>
              <p className="contact-sub">
                Have a project in mind? Tell me what you want to ship — I&apos;ll reply with how I&apos;d approach it.
              </p>
              <Squiggle className="contact-arrow" />
            </div>
          </div>
          <div className="contact-right">
            <span className="contact-pill">Contact me</span>
            <ul className="contact-list">
              <li>
                <span aria-hidden>✉</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span aria-hidden>☎</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
                <a className="wa" href={profile.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <span aria-hidden>in</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/harshit-chadha
                </a>
              </li>
              <li>
                <span aria-hidden>⌘</span>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  github.com/harshit0571
                </a>
              </li>
              <li>
                <span aria-hidden>⌖</span>
                <span>India · remote worldwide</span>
              </li>
            </ul>
            <span className="thanks" aria-hidden>
              Thank
              <br />
              you! ♥
            </span>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-inner">
          <span>
            Passionate about AI.
            <br />
            Focused on results.
          </span>
          <span className="foot-mid">
            <Asterisk className="foot-star" color="#fff" /> Available for freelance &amp; remote projects
          </span>
        </div>
      </footer>
    </>
  );
}
