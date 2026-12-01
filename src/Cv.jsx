import React, { useEffect } from "react";
export default function Cv({ data, file }) {
  const { person, academics, networking, cv } = data;
  useEffect(() => {
    const previous = document.title;
    document.title = person.name + " | CV";
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, []);
  return (
    <main id="main" tabIndex={-1} className="wrap cv-page">
      <div className="cv-actions">
        <a href="#home">Back to portfolio</a>
        {file && (
          <a className="btn" download href={file}>
            Download PDF
          </a>
        )}
        <button className="btn" onClick={() => window.print()}>
          Print CV
        </button>
      </div>
      <article className="cv-sheet">
        <header>
          <h1>{person.name}</h1>
          <p className="cv-headline">{person.headline}</p>
          <div className="cv-contact">
            {[
              [networking.email, "mailto:" + networking.email],
              [
                networking.github?.replace(/^https?:\/\/(www\.)?|\/$/g, ""),
                networking.github,
              ],
              [
                networking.linkedin?.replace(/^https?:\/\/(www\.)?|\/$/g, ""),
                networking.linkedin,
              ],
            ]
              .filter(([name, url]) => name && url)
              .map(([name, url]) => (
                <a key={name} href={url}>
                  {name}
                </a>
              ))}
          </div>
        </header>
        <section>
          <h2>Professional summary</h2>
          <p>{cv.summary}</p>
        </section>
        <section>
          <h2>Education</h2>
          <h3>
            {academics.degree} ({academics.programme})
          </h3>
          <p>
            {academics.university} · {academics.duration}
          </p>
        </section>
        <section>
          <h2>Recognition</h2>
          {data.certifications
            .filter((r) => cv.recognition.includes(r.id))
            .map((r) => (
              <div key={r.id}>
                <h3>{r.title}</h3>
                <p>
                  {r.issuer}
                  {data.activities.find((a) => a.id === r.id)?.date &&
                    " · " + data.activities.find((a) => a.id === r.id).date}
                </p>
              </div>
            ))}
        </section>
        <section>
          <h2>Skills</h2>
          {data.skills
            .filter((s) => s.items.length)
            .map((s) => (
              <p key={s.title}>
                <strong>{s.title}</strong>
                {" — "}
                {s.items.filter((item) => item !== s.title).join(", ")}
              </p>
            ))}
        </section>
        <section>
          <h2>Academic project</h2>
          {data.projects
            .filter((r) => cv.projects.includes(r.id))
            .map((r) => (
              <div key={r.id}>
                <h3>{r.title}</h3>
                <p>
                  {r.status} · {r.role}
                </p>
                <p>{r.summary}</p>
                {r.contribution && (
                  <p>
                    <strong>Individual contribution</strong> — {r.contribution}
                  </p>
                )}
                <p className="cv-team-label">
                  <strong>Team outcomes</strong>
                </p>
                <ul>
                  {[].concat(r.outcome || []).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
        </section>
        <section>
          <h2>Hands-on security practice</h2>
          {data.activities
            .filter((r) => cv.activities.includes(r.id))
            .map((r) => (
              <p key={r.id}>{r.summary}</p>
            ))}
        </section>
        <section>
          <h2>Training</h2>
          {data.certifications
            .filter((r) => cv.training.includes(r.id))
            .map((r) => (
              <div key={r.id}>
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
                <p className="cv-status">{r.status}</p>
              </div>
            ))}
        </section>
      </article>
    </main>
  );
}
