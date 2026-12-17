import { Orbit } from "./Orbit";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  MapPin,
  X,
  Menu,
  Layers,
  Terminal,
  Database,
  Wrench,
  Copy,
  Check,
  Mail,
  Sun,
  Moon,
} from "lucide-react";
import { Github, Linkedin } from "./components/Icons";
import {
  projects,
  skills,
  contactLinks as links,
  education,
  certifications,
} from "./data";
const resume = "/Tanmay-Pawar-Resume.pdf";
const sections = ["Projects", "About", "Skills", "Education"];
const icons = [Layers, Terminal, Database, Wrench];
function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(
    () => localStorage.getItem("theme") === "light",
  );
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="bar wrap"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <a href="#top" className="brand">
          <b>
            TP<span>.</span>
          </b>{" "}
          Tanmay Pawar
        </a>
        <nav className={open ? "open" : ""}>
          {sections.map((x) => (
            <a key={x} href={"#" + x.toLowerCase()}>
              {x}
            </a>
          ))}
        </nav>
        <button
          aria-label="Switch color theme"
          className="icon"
          onClick={() => setLight(!light)}
        >
          {light ? <Moon /> : <Sun />}
        </button>
        <a className="btn small" href="#contact">
          Let's talk <ArrowUpRight />
        </a>
        <button
          className="mobile icon"
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div>
        <small className="status">
          <i />
          Available for opportunities
        </small>
        <h1>
          Tanmay
          <br />
          <span className="surname">Pawar.</span>
        </h1>
        <h2>MERN Stack Developer</h2>
        <p>
          I build full-stack web apps, from responsive React interfaces to the
          Node.js APIs behind them.
        </p>
        <div className="actions">
          <a className="btn" href="#projects">
            View projects <ArrowDown />
          </a>
          <a className="btn outline" href={resume} download>
            Résumé <Download />
          </a>
        </div>
        <div className="social">
          <a href={links.github} aria-label="GitHub">
            <Github />
          </a>
          <a href={links.linkedin} aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href={links.email} aria-label="Email">
            <Mail />
          </a>
          <small>
            <MapPin /> India · <Clock />
          </small>
        </div>
      </div>
      <Orbit />
      <svg
        className="waves"
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${260 + i * 7} C400 ${480 - i * 7} 740 ${30 + i * 17} 1040 ${245 + i * 3} S1320 ${60 + i * 6} 1480 ${135 - i * 4}`}
          />
        ))}
      </svg>
    </section>
  );
}
function Clock() {
  const [time, tick] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => tick(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <time>
      {time.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })}
    </time>
  );
}
function Heading({ num, text }: { num: string; text: string }) {
  return (
    <div className="heading">
      <small>[ 0{num} ]</small>
      <h2>{text}</h2>
      <div />
    </div>
  );
}
function Projects() {
  const [filter, setFilter] = useState("All");
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const item = projects[index];
  return (
    <section id="projects">
      <Heading num="1" text="Selected projects" />
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", "Live demos", "TypeScript", "Node.js", "Python"].map((t) => (
          <button
            key={t}
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid">
        {projects.map((p, i) => (
          <article
            hidden={
              !(
                filter === "All" ||
                (filter === "Live demos" ? p.url : p.stack.includes(filter))
              )
            }
            key={p.title}
          >
            <button
              className="preview"
              aria-label={"Explore " + p.title}
              onClick={() => {
                select(i);
                dialog.current?.showModal();
              }}
            >
              <img loading="lazy" src={p.image} alt={p.title + " preview"} />
            </button>
            <div className="content">
              <small>
                0{i + 1} / {p.category}
              </small>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <Tags list={p.stack.slice(0, 4)} />
              <div className="row">
                <button
                  onClick={() => {
                    select(i);
                    dialog.current?.showModal();
                  }}
                >
                  See details <ArrowUpRight />
                </button>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="modalTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="content">
          <button
            className="icon close"
            aria-label="Close details"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <small>{item.category}</small>
          <h3 id="modalTitle">{item.title}</h3>
          <img src={item.image} alt={item.title} />
          <ul>
            {item.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Tags list={item.stack} />
          {item.url && (
            <a className="btn" href={item.url} target="_blank" rel="noreferrer">
              Open live site <ArrowUpRight />
            </a>
          )}
        </div>
      </dialog>
    </section>
  );
}
function Tags({ list }: { list: string[] }) {
  return (
    <div className="tags">
      {list.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function Background() {
  return (
    <>
      <section id="about">
        <Heading num="2" text="About me" />
        <div className="grid about">
          <div>
            <h3>From interface to database.</h3>
            <p>
              I'm a MERN stack developer at IRTCM India Private Limited in Pune.
              I build dashboards, reusable forms and APIs for payroll and
              employee records while pursuing my M.Sc. in Computer Applications.
            </p>
          </div>
          <div>
            <h3>Beyond the screen</h3>
            <p>
              I've competed at state level in Yogasan and Mallakhamb and
              volunteered with Doorstep School Foundation.
            </p>
            <Tags list={["English", "Marathi", "Hindi", "Japanese"]} />
          </div>
        </div>
      </section>
      <section id="skills">
        <Heading num="3" text="Technical toolkit" />
        <div className="grid">
          {Object.entries(skills).map(([name, list], i) => {
            const Icon = icons[i];
            return (
              <article key={name} className="content">
                <Icon />
                <h3>{name}</h3>
                <Tags list={list} />
              </article>
            );
          })}
        </div>
      </section>
      <section id="education">
        <Heading num="4" text="Education" />
        {education.map((e) => (
          <div className="study" key={e.period}>
            <small>{e.period}</small>
            <div>
              <h3>{e.course}</h3>
              <p>{e.institute}</p>
            </div>
            <small>{e.meta}</small>
          </div>
        ))}
        <h3 className="cert">Certifications</h3>
        <div className="grid">
          {certifications.map((c) => (
            <a
              className="row"
              key={c.title}
              href={c.link}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                {c.title}
                <p>{c.provider}</p>
              </div>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
function Contact() {
  const [msg, setMsg] = useState("");
  const email = links.email.slice(7);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMsg("Copied");
    } catch {
      setMsg("Select the email to copy");
    }
    setTimeout(() => setMsg(""), 2400);
  }
  return (
    <footer id="contact">
      <small>
        <i />
        Open to full-time roles
      </small>
      <h2>
        Let’s talk<span>.</span>
      </h2>
      <div className="actions">
        <a href={links.email}>{email}</a>
        <button className="icon" onClick={copy} aria-label="Copy email">
          {msg === "Copied" ? <Check /> : <Copy />}
        </button>
        <small role="status">{msg}</small>
      </div>
      <div className="row">
        <a href={links.phone}>+91 9022620336</a>
        <a href={links.github}>
          GitHub <ArrowUpRight />
        </a>
        <a href={links.linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
        <a href={resume} download>
          Résumé <Download />
        </a>
        <a href="#top">
          Top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <div id="top">
      <Header />
      <main className="wrap">
        <Hero />
        <Projects />
        <Background />
        <Contact />
      </main>
    </div>
  );
}
