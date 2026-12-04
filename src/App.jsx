import React, { useState, useEffect } from "react";
import photo from "./assets/profile.jpg";
import {
  profile, stats, skills, experience, projects, education,
  certifications, softSkills, languages,
} from "./data.js";

/* ---------- tiny inline icons ---------- */
const Icon = ({ d, size = 18, fill = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"}
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {[].concat(d).map((p, i) => <path key={i} d={p} />)}
  </svg>
);
const icons = {
  sun: ["M12 3v2", "M12 19v2", "M5.6 5.6l1.4 1.4", "M17 17l1.4 1.4", "M3 12h2", "M19 12h2", "M5.6 18.4L7 17", "M17 7l1.4-1.4", "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z"],
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
  close: ["M6 6l12 12", "M18 6L6 18"],
  arrow: ["M7 17L17 7", "M8 7h9v9"],
  mail: ["M4 6h16v12H4z", "M4 7l8 6 8-6"],
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  pin: ["M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z", "M12 7.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"],
  copy: ["M9 9h11v11H9z", "M5 15H4V4h11v1"],
  check: "M5 12l5 5L20 7",
  github: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z",
  linkedin: ["M4 9h4v11H4z", "M6 3.5a2 2 0 1 1 0 4a2 2 0 0 1 0-4z", "M10 9h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.4 0 4 2.2 4 5V20h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H10z"],
};

const NAV = [
  ["about", "About"], ["skills", "Skills"], ["experience", "Experience"],
  ["projects", "Projects"], ["education", "Education"], ["contact", "Contact"],
];

/* ---------- theme ---------- */
function readTheme() {
  try { return localStorage.getItem("pa-theme"); } catch (e) { return null; }
}
function systemDark() {
  return typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches;
}

function useTheme() {
  const [theme, setTheme] = useState(() => readTheme() || (systemDark() ? "dark" : "light"));
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("pa-theme", next); } catch (e) { /* storage unavailable */ }
  };
  return [theme, toggle];
}

/* ---------- pieces ---------- */
function SectionHead({ route, title, intro }) {
  return (
    <header className="sec-head">
      <p className="route">
        <span className="r-class">Route</span>::<span className="r-fn">get</span>(
        <span className="r-str">'/{route}'</span>)
      </p>
      <h2>{title}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  );
}

function CopyField({ icon, label, value }) {
  const [done, setDone] = useState(false);
  const copy = async (e) => {
    const field = e.currentTarget.parentElement.querySelector(".copy-value");
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch (err) {
      const range = document.createRange();
      range.selectNodeContents(field);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  };
  return (
    <div className="copy-field">
      <span className="cf-icon"><Icon d={icons[icon]} /></span>
      <div className="cf-text">
        <span className="cf-label">{label}</span>
        <span className="copy-value">{value}</span>
      </div>
      <button type="button" className="icon-btn" onClick={copy} aria-label={"Copy " + label}>
        <Icon d={done ? icons.check : icons.copy} size={16} />
        <span className="cf-tip">{done ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

function ContactForm() {
  const empty = { name: "", email: "", subject: "", message: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const keyReady = profile.web3formsKey && !profile.web3formsKey.startsWith("YOUR_");

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!keyReady) {
      setStatus("error");
      setError("The form isn't connected yet. Email me directly at " + profile.email + ".");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: form.subject || "New message from your portfolio",
          from_name: form.name,
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: "",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setForm(empty);
      } else {
        throw new Error(data.message || "Sending failed");
      }
    } catch (err) {
      setStatus("error");
      setError("Your message didn't send. Check your connection and try again, or email " + profile.email + ".");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-card form-done" role="status">
        <span className="done-icon"><Icon d={icons.check} size={26} /></span>
        <h3>Message sent</h3>
        <p>Thanks for reaching out. I'll reply to your email soon.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h3 className="form-title">Send me a message</h3>
      <div className="form-row">
        <label className="field" htmlFor="cf-name">
          <span>Your name</span>
          <input id="cf-name" type="text" required autoComplete="name" placeholder="Rahul Sharma"
            value={form.name} onChange={update("name")} />
        </label>
        <label className="field" htmlFor="cf-email">
          <span>Your email</span>
          <input id="cf-email" type="email" required autoComplete="email" placeholder="you@company.com"
            value={form.email} onChange={update("email")} />
        </label>
      </div>
      <label className="field" htmlFor="cf-subject">
        <span>Subject</span>
        <input id="cf-subject" type="text" placeholder="Laravel developer role"
          value={form.subject} onChange={update("subject")} />
      </label>
      <label className="field" htmlFor="cf-message">
        <span>Message</span>
        <textarea id="cf-message" required rows="5" placeholder="Tell me about the role or project…"
          value={form.message} onChange={update("message")} />
      </label>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary btn-send" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"} <Icon d={icons.arrow} size={16} />
      </button>
    </form>
  );
}

function CodeCard() {
  return (
    <div className="code-card" aria-label="Profile summary written as Laravel code">
      <div className="code-bar">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="code-file">DeveloperController.php</span>
      </div>
      <pre><code>
<span className="c-var">$dev</span> = <span className="c-class">Developer</span>::<span className="c-fn">find</span>(<span className="c-str">'prajakta'</span>);{"\n\n"}
<span className="c-var">$dev</span>-&gt;stack;     <span className="c-com">// ['PHP 8.2', 'Laravel 11', 'MySQL']</span>{"\n"}
<span className="c-var">$dev</span>-&gt;building;  <span className="c-com">// 'Effectus Content Platform'</span>{"\n"}
<span className="c-var">$dev</span>-&gt;years;     <span className="c-com">// 6+</span>{"\n"}
<span className="c-var">$dev</span>-&gt;location;  <span className="c-com">// 'Nagpur, IN'</span>{"\n\n"}
<span className="c-key">return</span> <span className="c-fn">response</span>()-&gt;<span className="c-fn">json</span>(<span className="c-var">$dev</span>, <span className="c-num">200</span>);<span className="caret" />
      </code></pre>
    </div>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="app">
      <nav className={"nav" + (scrolled ? " is-scrolled" : "")}>
        <div className="nav-inner wrap">
          <a href="#top" className="brand" onClick={go("top")} aria-label="Back to top">
            <span className="brand-mark">PA</span>
            <span className="brand-name">Prajakta Ambekar</span>
          </a>
          <div className={"nav-links" + (menuOpen ? " open" : "")}>
            {NAV.map(([id, label]) => (
              <a key={id} href={"#" + id} onClick={go(id)}>{label}</a>
            ))}
          </div>
          <div className="nav-actions">
            <button type="button" className="theme-btn" onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
              <Icon d={theme === "dark" ? icons.sun : icons.moon} />
              <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button type="button" className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              <Icon d={menuOpen ? icons.close : icons.menu} />
            </button>
          </div>
        </div>
      </nav>

      <main id="top">
        {/* HERO */}
        <section className="hero" id="about">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="status"><span className="pulse" /> Currently at Valethi Technologies</p>
              <h1>
                Prajakta<br />Ambekar<span className="h-dot">.</span>
              </h1>
              <p className="hero-role">{profile.role}</p>
              <p className="hero-summary">{profile.summary}</p>
              <div className="hero-ctas">
                <a href="#projects" onClick={go("projects")} className="btn btn-primary">
                  See my work <Icon d={icons.arrow} size={16} />
                </a>
                <a href="#contact" onClick={go("contact")} className="btn btn-ghost">Get in touch</a>
              </div>
              <p className="hero-loc"><Icon d={icons.pin} size={16} /> {profile.location}</p>
            </div>

            <div className="hero-visual">
              <div className="photo-frame">
                <img src={photo} alt="Portrait of Prajakta Ambekar" width="440" height="440" />
                <span className="photo-tag">php artisan serve</span>
              </div>
              <CodeCard />
            </div>
          </div>

          <div className="wrap">
            <dl className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="wrap">
            <SectionHead route="skills" title="Skills & toolkit"
              intro="Backend first: clean MVC structure, well-indexed MySQL and APIs that stay fast under real catalog sizes." />
            <div className="skill-grid">
              {skills.map((g) => (
                <div className="skill-group" key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section alt" id="experience">
          <div className="wrap">
            <SectionHead route="experience" title="Work experience"
              intro="Six years across product platforms, CRMs and admin systems." />
            <ol className="timeline">
              {experience.map((job) => (
                <li className="job" key={job.company}>
                  <div className="job-meta">
                    <span className="job-period">{job.period}</span>
                    {job.current && <span className="pill">Current</span>}
                    <span className="job-place">{job.place}</span>
                  </div>
                  <div className="job-body">
                    <h3>{job.role}</h3>
                    <p className="job-company">{job.company}</p>
                    <ul className="job-points">
                      {job.points.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="wrap">
            <SectionHead route="projects" title="Selected projects" />
            <div className="project-grid">
              {projects.map((p) => (
                <article className={"project" + (p.featured ? " featured" : "")} key={p.title}>
                  <div className="project-top">
                    <span className="project-kind">{p.featured ? "Featured · In production" : p.tag}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="stack">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                  {p.link && (
                    <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                      {p.linkLabel} <Icon d={icons.arrow} size={15} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section alt" id="education">
          <div className="wrap">
            <SectionHead route="education" title="Education & certifications" />
            <div className="edu-grid">
              <div className="edu-col">
                <h3 className="col-title">Education</h3>
                {education.map((e) => (
                  <div className="edu-item" key={e.title}>
                    <div className="edu-row">
                      <h4>{e.title}</h4>
                      <span className="edu-score">{e.score}</span>
                    </div>
                    <p>{e.place}</p>
                    <span className="edu-period">{e.period}</span>
                  </div>
                ))}
              </div>
              <div className="edu-col">
                <h3 className="col-title">Certifications</h3>
                {certifications.map((c) => (
                  <div className="edu-item" key={c.title}>
                    <div className="edu-row">
                      <h4>{c.title}</h4>
                      <span className="edu-score">{c.year}</span>
                    </div>
                    {c.by && <p>{c.by}</p>}
                  </div>
                ))}
                <h3 className="col-title spaced">Strengths</h3>
                <ul className="chips">
                  {softSkills.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
                <h3 className="col-title spaced">Languages</h3>
                <ul className="langs">
                  {languages.map((l) => (
                    <li key={l.name}><strong>{l.name}</strong><span>{l.level}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-info">
              <SectionHead route="contact" title="Let's build something solid." />
              <p className="contact-text">
                Open to PHP and Laravel roles and backend projects. Send a message with the form and it comes straight to my inbox.
              </p>
              <div className="contact-card">
                <CopyField icon="mail" label="Email" value={profile.email} />
                <CopyField icon="phone" label="Phone" value={profile.phone} />
                <CopyField icon="pin" label="Location" value={profile.location} />
              </div>
              <div className="socials">
                <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Icon d={icons.linkedin} size={16} /> LinkedIn
                </a>
                <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Icon d={icons.github} size={16} fill /> GitHub
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span className="mono">Built with React</span>
        </div>
      </footer>
    </div>
  );
}
