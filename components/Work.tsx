import type { CSSProperties } from "react";
import { projects, type Project } from "@/content/projects";
import { Arrow } from "./Marks";
import { Plate } from "./Plate";
import "@/styles/work.css";

export function transitionFor(id: string): CSSProperties {
  return { viewTransitionName: "plate-"+id };
}

const widths = [600, 960, 1200, 1536, 1672];

export function Showcase({ image, id, article = false }: {
  image: NonNullable<Project["showcase"]>;
  id: string;
  article?: boolean;
}) {
  const source = (width: number) => image.directory + "/showcase-" + width + ".webp?v=2";
  const full = source(1672);
  return <figure className="showcase">
    <div className="device-shot" style={transitionFor(id)}>
      <img src={full} alt={image.alt} width={1672} height={941}
        srcSet={widths.map(w => source(w) + " " + w + "w").join(", ")}
        sizes={article ? "(max-width: 900px) 89vw, (max-width: 1500px) 82vw, 1232px"
          : "auto, (max-width: 900px) 89vw, (max-width: 1734px) 51vw, 875px"}
        loading={article ? "eager" : "lazy"} fetchPriority={article ? "high" : "auto"}
        decoding="async"/>
    </div>
    <figcaption>
      {image.caption}
      {article && <a className="ink-link" href={full}>View full size <Arrow/></a>}
    </figcaption>
  </figure>;
}

export function ProjectCredit({ credit }: {credit: NonNullable<Project["collaboration"]>}) {
  return <div className="project-credit">
    <strong>{credit.role}</strong>
    <span>Collaborative project with {credit.collaborator}</span>
  </div>;
}

export function Outcomes({ project }: {project: Project}) {
  if (!project.outcomes?.length) return null;
  return <div className="outcomes">
    <p>Reported project results</p>
    <dl>{project.outcomes.map(o => <div key={o.label}><dt>{o.label}</dt><dd>{o.figure}</dd></div>)}</dl>
  </div>;
}

export function Work() {
  const selected = projects.filter(p => p.featured);
  const more = projects.filter(p => !p.featured);
  if (!projects.length) return null;
  return <section id="work" className="work wrap" aria-labelledby="selected">
    <header className="work-heading">
      <h2 id="selected">Selected <span>work</span></h2>
      <p>Principles, put into practice.</p>
    </header>
    {selected.map((p,i) => <div className="work-scene" key={p.id}>
      <article className={"feature grid "+(i===0?"opening":i%2?"reverse":"")}>
        {p.showcase ? <Showcase image={p.showcase} id={p.id}/> :
          <div className="print" style={transitionFor(p.id)}><Plate visual={p.visual}/></div>}
        <div className="description">
          <p className="meta">{p.category}{p.date && <span>{p.date}</span>}</p>
          <h3><a href={"/work/"+p.slug}>{p.title}</a></h3>
          {p.collaboration && <ProjectCredit credit={p.collaboration}/>}
          <p>{p.summary}</p>
          <Outcomes project={p}/>
          <span className="case-link">Read case study <Arrow direction="right"/></span>
        </div>
      </article>
    </div>)}
    {more.length>0 && <div className="archive"><h3>More work</h3>
      {more.map(p => <a href={"/work/"+p.slug} key={p.id}>{p.title}<Arrow direction="right"/></a>)}
    </div>}
  </section>;
}
