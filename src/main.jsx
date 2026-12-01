import Cv from "./Cv";
import CyberCat from "./CyberCat";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Shield,
  Sun,
  Moon,
  Menu,
  X,
  Layers3,
  Download,
  GraduationCap,
  Building2,
  CalendarDays,
  FolderOpen,
  BookOpen,
  Award,
  BriefcaseBusiness,
  Trophy,
  Handshake,
  Link2,
  Printer,
  ChevronUp,
  ChevronDown,
  Focus,
  Target,
  ChevronLeft,
  FileText,
  ExternalLink,
} from "lucide-react";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/dm-sans";
const data = __PUBLIC_PORTFOLIO__;
const categories = __STUDY_CATEGORIES__;
import { sections } from "./records";
import Identity from "./Identity";
import "./style.css";
const { person: p, academics: a, networking: n } = data;
const icons = {
  projects: FolderOpen,
  studies: BookOpen,
  certifications: Award,
  internships: BriefcaseBusiness,
  activities: Trophy,
  leadership: Handshake,
};
const documents = data.documents.filter((doc) => doc.file?.trim());
const cvFile = documents.find((doc) => doc.id === "professional-cv")?.file;
const permitted = data.references;
const netLinks = [
  ["LinkedIn", n.linkedin],
  ["GitHub", n.github],
  ["Phone", n.phone ? "tel:" + n.phone : ""],
  ["Email", n.email ? "mailto:" + n.email : ""],
].filter(([, url]) => url);
function available(id) {
  if (id === "documents") return documents.length > 0;
  if (id === "references") return !data.hideEmpty || permitted.length > 0;
  if (!data.hideEmpty) return true;
  if (id === "networking") return netLinks.length + n.connections.length > 0;
  if (id === "skills") return data.skills.some((s) => s.items.length);
  return !Array.isArray(data[id]) || data[id].length > 0;
}
const primary = [
  ["home", "Overview"],
  ["academic", "Academics"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["studies", "Case Studies"],
].filter(([id]) => available(id));
const more = [
  ...Object.entries(sections)
    .filter(([id]) => id !== "studies" && id !== "projects")
    .map(([id, s]) => [id, s.label]),
  ["networking", "Professional Networking"],
  ["references", "Professional References"],
  ["documents", "Documents"],
].filter(([id]) => available(id));
function links(items) {
  return items.map(([text, url]) => (
    <a key={text} href={url}>
      {text} <ExternalLink size={14} />
    </a>
  ));
}
function Value({ value }) {
  return Array.isArray(value) ? (
    <ul>
      {value.map((v, i) => (
        <li key={i}>{v}</li>
      ))}
    </ul>
  ) : (
    <p>{value}</p>
  );
}
function Heading({ title, kicker, children }) {
  return (
    <div className="section-title">
      <div>
        {kicker && (
          <div className="eyebrow">
            <i />
            {kicker}
          </div>
        )}
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
function Empty({ Icon, title, children }) {
  return (
    <div className="empty">
      <Icon size={25} />
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
    </div>
  );
}
function RecordList({ id }) {
  const info = sections[id],
    Icon = icons[id],
    [category, setCategory] = useState("");
  const records = data[id].filter((r) => !category || r.category === category);
  return (
    <section id={id}>
      <Heading
        title={info.label}
        kicker={
          id === "studies"
            ? "Research journal"
            : id === "projects"
              ? "Selected work"
              : undefined
        }
      />
      {id === "studies" && data.studies.length > 0 && (
        <label className="filter">
          Category{" "}
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      )}
      {records.length ? (
        <div
          className={
            id === "internships"
              ? "timeline"
              : id === "projects" || id === "studies"
                ? "work-list"
                : "cards"
          }
        >
          {records.map((r) => (
            <a
              className="record panel"
              key={r.id}
              href={"#/" + id + "/" + encodeURIComponent(r.id)}
            >
              {r.cover && <img loading="lazy" src={r.cover} alt="" />}
              <Icon />
              <small>
                {[r.category, r.status, r.date].filter(Boolean).join(" · ")}
              </small>
              <h3>{r.title}</h3>
              <p>{r.summary}</p>
              <span>
                {id === "projects"
                  ? "Read project notes"
                  : id === "studies"
                    ? "Read case study"
                    : "View details"}
              </span>
            </a>
          ))}
        </div>
      ) : (
        <p className="empty-note">
          {category ? "No studies in this category." : info.empty}
        </p>
      )}
    </section>
  );
}
function Evidence({ items }) {
  const [index, set] = useState(null),
    ref = useRef(null);
  useEffect(() => {
    if (index !== null && !ref.current.open) ref.current.showModal();
  }, [index]);
  if (!items.length) return null;
  return (
    <>
      <h2>Supporting evidence</h2>
      <div className="gallery">
        {items.map((v, i) => (
          <button key={i} onClick={() => set(i)}>
            {v.type === "pdf" ? (
              <FileText />
            ) : (
              <img loading="lazy" src={v.url} alt="" />
            )}
            {v.label}
          </button>
        ))}
      </div>
      <div className="print-evidence">
        {items.map((v, i) => (
          <a key={i} href={v.url}>
            {v.label}
          </a>
        ))}
      </div>
      <dialog ref={ref} onClose={() => set(null)} aria-label="Evidence preview">
        {index !== null && (
          <>
            <header>
              <strong>{items[index].label}</strong>
              <button
                autoFocus
                className="icon"
                aria-label="Close preview"
                onClick={() => ref.current.close()}
              >
                <X />
              </button>
            </header>
            {items[index].type === "pdf" ? (
              <object
                aria-label={items[index].label}
                type="application/pdf"
                data={items[index].url}
              >
                <a href={items[index].url}>Open report</a>
              </object>
            ) : (
              <img src={items[index].url} alt={items[index].label} />
            )}
            <div className="controls">
              <button disabled={index === 0} onClick={() => set(index - 1)}>
                Previous
              </button>
              <a href={items[index].url}>Open file</a>
              <button
                disabled={index === items.length - 1}
                onClick={() => set(index + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
function Detail({ kind, id }) {
  const spec = Object.hasOwn(sections, kind) ? sections[kind] : null,
    r = spec && data[kind].find((v) => v.id === id);
  useEffect(() => {
    document.title = (r?.title || "Entry unavailable") + " | " + p.name;
    document.getElementById("main")?.focus({ preventScroll: true });
    return () => {
      document.title = p.name + " | Cybersecurity Portfolio";
    };
  }, [r]);
  return (
    <main
      id="main"
      tabIndex={-1}
      className={"wrap detail " + (kind === "studies" ? "study" : "")}
    >
      <a className="back" href={"#" + (spec ? kind : "home")}>
        <ChevronLeft size={16} /> Back to {spec?.label || "overview"}
      </a>
      {r ? (
        <>
          <div className="eyebrow">{spec.label}</div>
          <h1>{r.title}</h1>
          <small>
            {[r.category, r.status, r.date].filter(Boolean).join(" · ")}
          </small>
          {kind === "studies" && <h2>Executive summary</h2>}
          <p className="lead">{r.summary}</p>
          {r.cover && (
            <img className="cover" src={r.cover} alt={r.coverAlt || ""} />
          )}
          {spec.parts.map(
            ([k, label]) =>
              r[k]?.length > 0 && (
                <div key={k}>
                  <h2>{label}</h2>
                  {k === "issuer" && (r.issuerLogo || r.issuerUrl) ? (
                    <span className="issuer">
                      {r.issuerLogo && (
                        <img width="44" height="44" alt="" src={r.issuerLogo} />
                      )}{" "}
                      {r.issuerUrl ? (
                        <a href={r.issuerUrl}>{r.issuer}</a>
                      ) : (
                        r.issuer
                      )}
                    </span>
                  ) : (
                    <Value value={r[k]} />
                  )}
                </div>
              ),
          )}
          {kind === "studies" && r.sources?.length > 0 && (
            <>
              <h2>References</h2>
              <ol className="sources">
                {r.sources.map((v) => (
                  <li key={v.url}>
                    <a href={v.url}>{v.label}</a>
                  </li>
                ))}
              </ol>
              <button
                className="btn study-print"
                onClick={() => window.print()}
              >
                Print / Save report
              </button>
            </>
          )}
          <div className="link-list">
            {links([
              ...spec.links
                .filter(([k]) => r[k])
                .map(([k, label]) => [label, r[k]]),
              ...(kind === "studies" ? [] : r.sources || []).map((v) => [
                v.label,
                v.url,
              ]),
            ])}
          </div>
          <Evidence items={r.evidence || []} />
        </>
      ) : (
        <h1>Entry unavailable</h1>
      )}
    </main>
  );
}
function Overview() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="hero-zone">
        <div className="wrap hero" id="home">
          <div className="intro">
            <div className="eyebrow">
              <i /> Professional portfolio
            </div>
            <h1>
              {p.name.split(" ").slice(0, -1).join(" ")}{" "}
              <em>{p.name.split(" ").at(-1)}</em>
            </h1>
            <h2>
              {p.headline.split(" | ")[0]}{" "}
              <span className="role">{p.headline.split(" | ")[1]}</span>
            </h2>
            <p>{p.intro}</p>
            <div className="buttons">
              {available("projects") && (
                <a className="btn primary" href="#projects">
                  <Layers3 size={17} />
                  View Projects
                </a>
              )}
              {cvFile && (
                <a className="btn" download href={cvFile}>
                  <Download size={17} />
                  Download CV
                </a>
              )}
            </div>
            {netLinks.length > 0 && (
              <div className="link-list">{links(netLinks)}</div>
            )}
          </div>
          <Identity person={p} academic={a} />
        </div>
      </div>
      <div className="focus-band">
        <div className="wrap focus">
          {[
            [GraduationCap, "Current programme", a.programme],
            [Focus, "Career aspiration", p.aspiration],
            [Target, "Long-term goal", p.goal],
          ].map(([Icon, k, v]) => (
            <div key={k}>
              <Icon />
              <div>
                <small>{k}</small>
                <strong>{v}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap content">
        <section id="academic">
          <Heading title="Academic Profile" kicker="Education" />
          <div className="academic-grid">
            <div className="panel degree">
              <div className="tile">
                <GraduationCap />
              </div>
              <div>
                <small>Undergraduate degree</small>
                <h3>{a.degree}</h3>
                <p>{a.programme}</p>
              </div>
            </div>
            <div className="panel">
              <div className="tile">
                <Building2 />
              </div>
              <small>University</small>
              <h3>{a.university}</h3>
            </div>
            <div className="panel">
              <div className="tile">
                <CalendarDays />
              </div>
              <small>Academic duration</small>
              <h3>{a.duration}</h3>
            </div>
          </div>
          <details>
            <summary>
              Academic details &amp; key strengths <ChevronDown size={16} />
            </summary>
            {[
              ["Relevant subjects", a.subjects],
              ["Academic achievements", a.achievements],
              ["Technical competencies", a.competencies],
              ["Key strengths", p.strengths],
            ]
              .filter(([, v]) => v.length > 0)
              .map(([k, v]) => (
                <div key={k}>
                  <h4>{k}</h4>
                  <Value value={v} />
                </div>
              ))}
          </details>
        </section>
        {available("skills") && (
          <section id="skills">
            <Heading
              title="Technical & Professional Skills"
              kicker="Learning & development"
            />
            <dl className="skill-index">
              {data.skills
                .filter((s) => s.items.length)
                .map((s) => (
                  <div key={s.title}>
                    <dt>{s.title}</dt>
                    <dd>{s.items.join(" · ")}</dd>
                  </div>
                ))}
            </dl>
          </section>
        )}
        {Object.keys(sections)
          .filter(available)
          .map((id) => (
            <RecordList key={id} id={id} />
          ))}
        {available("networking") && (
          <section id="networking">
            <Heading title="Professional Networking" kicker="Connections" />
            {netLinks.length + n.connections.length > 0 ? (
              <div className="panel">
                <div className="link-list">
                  {links(
                    netLinks.map(([label, url]) => [
                      label === "Phone"
                        ? n.phone
                        : label === "Email"
                          ? n.email
                          : label,
                      url,
                    ]),
                  )}
                </div>
                {n.connections.map((v) => (
                  <div key={v.title}>
                    <h3>{v.title}</h3>
                    <p>{v.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <Empty Icon={Link2} title="Contact details to follow">
                Professional profiles and networking information will appear
                here.
              </Empty>
            )}
          </section>
        )}
        {available("references") && (
          <section id="references">
            <Heading title="Professional References" kicker="Contacts" />
            {!permitted.length && (
              <p>Professional references have not been listed.</p>
            )}
            {permitted.map((r) => (
              <div className="panel" key={r.name}>
                <h3>{r.name}</h3>
                <p>
                  {r.designation}, {r.organisation}
                </p>
                <p>{r.association}</p>
              </div>
            ))}
          </section>
        )}
        {available("documents") && (
          <section id="documents">
            <Heading title="Documents" />
            <ul className="document-list">
              {documents.map((doc) => (
                <li key={doc.id}>
                  <span>{doc.title}</span>
                  <a
                    download
                    href={doc.file}
                    aria-label={"Download " + doc.title}
                  >
                    <Download size={16} aria-hidden="true" />
                    Download
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
function App() {
  const [hash, setHash] = useState(location.hash),
    [active, setActive] = useState("home"),
    [menu, setMenu] = useState(false),
    [extra, setExtra] = useState(false),
    [light, setLight] = useState(() => {
      try {
        return localStorage.getItem("theme") === "light";
      } catch {
        return false;
      }
    });
  const nav = useRef(null),
    mobileBtn = useRef(null),
    moreBtn = useRef(null);
  const detail = hash.startsWith("#/"),
    [, kind, rawId] = hash.split("/");
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    document.querySelector('meta[name="theme-color"]').content = light
      ? "#fafdfc"
      : "#0c1215";
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      /* Apply the theme for this session. */
    }
  }, [light]);
  useEffect(() => {
    const listener = () => {
      setHash(location.hash);
      setExtra(false);
      setMenu(false);
    };
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
  }, []);
  useEffect(() => {
    if (detail) {
      window.scrollTo(0, 0);
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    const sectionNodes = [...document.querySelectorAll("main section[id]")];
    const update = () => {
      let id = "home";
      for (const el of sectionNodes)
        if (el.getBoundingClientRect().top < 160) id = el.id;
      if (
        sectionNodes.length &&
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
      )
        id = sectionNodes.at(-1).id;
      setActive(id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [hash, detail]);
  useEffect(() => {
    const close = (e) => {
      if (!nav.current.contains(e.target)) {
        setExtra(false);
        setMenu(false);
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  useEffect(() => {
    let opened = [];
    const expand = () => {
      opened = Array.from(document.querySelectorAll("details:not([open])"));
      opened.forEach((el) => (el.open = true));
    };
    const restore = () => opened.forEach((el) => (el.open = false));
    window.addEventListener("beforeprint", expand);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", expand);
      window.removeEventListener("afterprint", restore);
    };
  }, []);
  const link = ([id, label]) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={(detail ? kind : active) === id ? "location" : undefined}
      onClick={() => {
        setMenu(false);
        setExtra(false);
      }}
    >
      {label}
    </a>
  );
  let entryId;
  try {
    entryId = decodeURIComponent(rawId || "");
  } catch {
    entryId = "";
  }
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header
        className="bar"
        ref={nav}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            (menu ? mobileBtn : moreBtn).current?.focus();
            setExtra(false);
            setMenu(false);
          }
        }}
      >
        <div className="wrap nav">
          <a href="#home" className="brand">
            <span className="brand-icon">
              <Shield size={21} />
            </span>
            {p.name}
            <b>.</b>
          </a>
          <nav className={menu ? "open" : ""} aria-label="Portfolio sections">
            {primary.map(link)}
            {more.length > 0 && (
              <div className="more">
                <button
                  ref={moreBtn}
                  aria-expanded={extra}
                  onClick={() => setExtra(!extra)}
                >
                  More <ChevronDown size={14} />
                </button>
                {extra && <div className="dropdown">{more.map(link)}</div>}
              </div>
            )}
          </nav>
          <div className="actions">
            <CyberCat />
            <button
              className="icon"
              aria-label={"Switch to " + (light ? "dark" : "light") + " mode"}
              onClick={() => setLight(!light)}
            >
              {light ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              ref={mobileBtn}
              className="icon mobile"
              aria-label="Navigation menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {hash === "#/cv" ? (
        <Cv data={data} file={cvFile} />
      ) : detail ? (
        <Detail key={hash} kind={kind} id={entryId} />
      ) : (
        <Overview />
      )}
      <footer>
        <div className="wrap">
          <strong>{p.name}</strong>
          <span>Professional portfolio · {a.programme}</span>
          <a href="#/cv">View CV</a>
          <button onClick={() => window.print()}>
            <Printer size={16} />
            Print / Save PDF
          </button>
          <a href="#home">
            <ChevronUp size={16} />
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
