import Ask from "@/components/Ask";
import {
  education,
  experience,
  profile,
  projects,
  receipts,
  services,
  stack,
} from "@/lib/content";

const STEPS = ["guard", "rewrite", "route", "retrieve", "grade", "generate"];

export default function Page() {
  const [featured, ...rest] = projects;
  const [first, last] = profile.name.split(" ");

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="mark" aria-label="Harshit Chadha, back to top">
            HC<span>.</span>
          </a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-sm" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="pulse" aria-hidden /> {profile.title} · {profile.location}
              </p>
              <h1 className="name">
                <span>{first}</span>
                <span className="name-last">{last}</span>
              </h1>
              <p className="role">{profile.role}</p>
              <p className="lede">{profile.summary}</p>
              <div className="cta-row">
                <a className="btn" href={`mailto:${profile.email}`}>
                  Start a project
                </a>
                <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </div>
            </div>
            <Ask />
          </div>
        </section>

        {/* RECEIPTS */}
        <section className="receipts" aria-label="Results">
          <div className="wrap receipts-row">
            {receipts.map((r) => (
              <div key={r.value} className="receipt">
                <span className="receipt-v">{r.value}</span>
                <span className="receipt-l">{r.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>Selected work</h2>
              <p>Production systems I designed and shipped. Click any project for the engineering detail.</p>
            </div>

            <article id={`work-${featured.id}`} className="feature">
              <div className="feature-top">
                <div>
                  <p className="kind">{featured.kind}</p>
                  <h3>{featured.name}</h3>
                  <p className="blurb">{featured.blurb}</p>
                  {featured.outcome && <p className="outcome">{featured.outcome}</p>}
                </div>
                <figure className="schematic" aria-label="LangGraph pipeline used in production">
                  <figcaption>LangGraph state graph</figcaption>
                  <ol className="graph graph-static">
                    {STEPS.map((s) => (
                      <li key={s} className="node past">
                        <span className="node-name">{s}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="loop">
                    <span>agent</span>
                    <span aria-hidden>⇄</span>
                    <span>tools</span>
                    <span className="loop-note">confirm before any write</span>
                  </div>
                </figure>
              </div>
              <dl className="details">
                {featured.details.map((d) => (
                  <div key={d.k}>
                    <dt>{d.k}</dt>
                    <dd>{d.v}</dd>
                  </div>
                ))}
              </dl>
              <ul className="tags" aria-label="Built with">
                {featured.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>

            <div className="cards">
              {rest.map((p) => (
                <article key={p.id} id={`work-${p.id}`} className="card">
                  <p className="kind">{p.kind}</p>
                  <h3>{p.name}</h3>
                  <p className="blurb">{p.blurb}</p>
                  {p.outcome && <p className="outcome">{p.outcome}</p>}
                  <details>
                    <summary>How it&apos;s built</summary>
                    <dl className="details details-tight">
                      {p.details.map((d) => (
                        <div key={d.k}>
                          <dt>{d.k}</dt>
                          <dd>{d.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                  <ul className="tags" aria-label="Built with">
                    {p.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section section-alt">
          <div className="wrap">
            <div className="section-head">
              <h2>Experience</h2>
            </div>
            {experience.map((e) => (
              <article key={e.company} className="job">
                <div className="job-side">
                  <p className="job-period">{e.period}</p>
                  <p className="job-company">{e.company}</p>
                  <p className="ladder" aria-label="Promoted from SDE I to SDE III">
                    <span>SDE I</span>
                    <span className="arrow" aria-hidden>→</span>
                    <span className="now">SDE III</span>
                  </p>
                  <p className="ladder-note">double promotion · 12 months</p>
                </div>
                <div>
                  <h3>{e.role}</h3>
                  <p className="job-note">{e.note}</p>
                  <dl className="details details-single">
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
        </section>

        {/* STACK */}
        <section id="stack" className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>Tech stack</h2>
              <p>What I reach for, grouped by the layer of the product it serves.</p>
            </div>
            <div className="stack">
              {stack.map((g) => (
                <div key={g.id} className={`stack-group sg-${g.id}`}>
                  <h3>{g.name}</h3>
                  <p>{g.note}</p>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="services">
              <h3>What I can build for you</h3>
              <ul>
                {services.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong>
                    <span>{s.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section section-alt">
          <div className="wrap">
            <div className="section-head">
              <h2>Education</h2>
            </div>
            <div className="edu">
              {education.map((ed) => (
                <div key={ed.school} className="edu-row">
                  <div>
                    <h3>{ed.school}</h3>
                    <p>{ed.detail}</p>
                  </div>
                  <div className="edu-meta">
                    <span className="edu-score">{ed.score}</span>
                    <span>{ed.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="wrap">
            <p className="eyebrow">Available for client work · remote, worldwide</p>
            <h2>Have something to build?</h2>
            <p className="contact-sub">
              Tell me what you want to ship. I&apos;ll reply with how I&apos;d approach it.
            </p>
            <a className="contact-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="cta-row">
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js · hosted on GitHub Pages</span>
        </div>
      </footer>
    </>
  );
}
