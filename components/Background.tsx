import Image from "next/image";
import { ResumeLinks } from "./ResumeLinks";
import { ExperimentMatrix, ResearchDiagram } from "./ResearchDiagram";
import { achievements, capabilities, distinctions, education, experience, leadership, profile } from "@/content/profile";
import { Arrow, Stripes } from "./Marks";
import "@/styles/background.css";

export function Experience() {
  return <section id="experience" className="research" aria-labelledby="research-title">
    <div className="wrap">
      <h2 id="research-title">Experience</h2>
      {experience.map(job => <article className="study" key={job.id} id={job.id} aria-labelledby={job.id+"-role"}>
        <header className="study-head">
          <div className="study-meta">
            <p className="employer">
              <span><Stripes/>{job.institution}</span>
              {job.location && <span className="location">{job.location}</span>}
            </p>
            <p className="tenure">{job.dates}</p>
          </div>
          <div className="study-role">
            <h3 id={job.id+"-role"}>{job.role}</h3>
            {job.field && <p>{job.field}</p>}
          </div>
        </header>
        {job.kind === "development" ? (
          <dl className="internship-work grid">
            {job.work.map(([area, detail]) => <div key={area}>
              <dt>{area}</dt>
              <dd>{detail}</dd>
            </div>)}
          </dl>
        ) : <div className="grid notes">
          <div className="study-copy">
            <h4>{job.question}</h4>
            <p>{job.overview}</p>
            <details>
              <summary>Experimental setup</summary>
              <ExperimentMatrix method={job.method}/>
              <p>{job.details}</p>
              <p>{job.explanation}</p>
            </details>
          </div>
          <ResearchDiagram method={job.method} id={job.id}/>
        </div>}
      </article>)}
    </div>
  </section>;
}

export function About() {
  const photo = profile.portrait;
  return <section id="about" className="wrap bio" aria-labelledby="bio-title">
    <div className="grid biography">
      <div>
        <h2 id="bio-title">About me</h2>
        {photo && <Image {...photo} alt={photo.alt} sizes="(max-width:760px) 85vw, 32vw" />}
      </div>
      <div>
        {profile.about.map(line => <p key={line}>{line}</p>)}
        {education.map(e => <div className="education" key={e.school}>
          {e.results ? <>
            <h3>{e.school}</h3>
            {e.results.map(result => <p className="education-result" key={result.level}>
              <span>{result.level} · {result.year}</span>
              <strong>{(result.percentage / e.estimateDivisor).toFixed(2)} CGPA</strong>
            </p>)}
          </> : <>
            <h3>{e.degree}</h3><p>{e.school}</p>
            <p className="education-result">{e.dates} <strong>{e.grade}</strong></p>
          </>}
        </div>)}
        {profile.resume && <ResumeLinks href={profile.resume}/>}
      </div>
    </div>
    <section className="record" aria-label="Achievements and leadership">
      <h3>Competitions &amp; leadership</h3>
      <dl className="highlights">
        {achievements.map(a => <div key={a.name} className="grid">
          <dt>{a.name}</dt>
          <dd>{a.headline}</dd><dd>{a.detail}</dd>
        </div>)}
      </dl>
      <details>
        <summary>More results &amp; distinctions</summary>
        <dl>{distinctions.map(([event,description]) => <div className="grid" key={event}><dt>{event}</dt><dd>{description}</dd></div>)}</dl>
      </details>
      <a className="ink-link" href={profile.links.Codolio}>Programming profile on Codolio <Arrow/></a>
    </section>
    <section className="grid leadership" aria-labelledby="leadership">
      <header>
        <h3 id="leadership">Leadership &amp; hackathons</h3>
        <p>{leadership.role}</p>
        <p>{leadership.program}</p>
        <p>{leadership.dates}</p>
      </header>
      <div>
        {leadership.events.map(event => <article key={event.institution + event.date}>
          <header>
            <h4>{event.institution}</h4>
            <span>{event.date}</span>
          </header>
          <ul>{event.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </section>
    <section className="grid toolkit" aria-labelledby="skills">
      <h3 id="skills">Technical skills</h3>
      <dl>{capabilities.map(group => <div key={group.label}>
        <dt>{group.label}</dt>
        <dd>
          <ul className="skill-list" role="list">
            {group.skills.map(([icon, name]) => <li key={name}>
              <svg width="24" height="24" aria-hidden="true" focusable="false">
                <use href={`/icons/skills.svg#${icon}`} width="100%" height="100%"/>
              </svg>
              <span>{name}</span>
            </li>)}
          </ul>
          {group.href && <a className="ink-link" href={group.href}>{group.example}<Arrow direction={group.href.startsWith("#")?"up":"right"}/></a>}
        </dd>
      </div>)}</dl>
    </section>
  </section>;
}
