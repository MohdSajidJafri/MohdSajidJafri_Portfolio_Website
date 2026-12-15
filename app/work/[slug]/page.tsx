import { notFound } from "next/navigation";
import Image from "next/image";
import { projectFor, projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { Outcomes, ProjectCredit, Showcase, transitionFor } from "@/components/Work";
import { Plate } from "@/components/Plate";
import { Process } from "@/components/Process";
import { Arrow } from "@/components/Marks";
import { metadataFor, ProjectSchema } from "@/lib/metadata";
import "@/styles/work.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }
export const dynamicParams = false;

export async function generateMetadata({params}: Props) {
  const project = projectFor((await params).slug);
  if (!project) notFound();
  const credit = project.collaboration;
  const description = credit
    ? project.subtitle + ". " + credit.role + " by " + profile.name + " in collaboration with " + credit.collaborator + "."
    : project.summary;
  return metadataFor(project.title, description, "/work/"+project.slug, project.showcase);
}

export default async function Article({params}: Props) {
  const p = projectFor((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p)+1)%projects.length];
  const secondary = Boolean(p.showcase && p.visual);
  const process = p.process?.length ? (
    <Process stages={p.process} visual={p.visual} id={p.id}
      textOnly={!!p.showcase && !p.visual} secondary={secondary}/>
  ) : null;
  return <main id="main" className="wrap story">
    <ProjectSchema project={p}/>
    <article>
      <a className="ink-link back" href="/#work"><Arrow direction="left"/> Selected work</a>
      <header>
        <h1>{p.title}</h1>
        {p.collaboration && <ProjectCredit credit={p.collaboration}/>}
        <div className="byline">
          <p>{p.subtitle}{p.date && <span>{p.date}</span>}</p>
          {!!p.links?.length && <div className="project-links">
            {p.links.map(l => <a className="ink-link" key={l.href} href={l.href}>{l.label} <Arrow/></a>)}
          </div>}
        </div>
      </header>
      {p.showcase && <Showcase image={p.showcase} id={p.id} article/>}
      {!secondary && process}
      {!process && !p.showcase && <figure className="spread" style={transitionFor(p.id)}>
        <Plate visual={p.visual}/>
        <figcaption>Concept illustration{p.visual==="ledger" && " · Illustrative values"}</figcaption>
      </figure>}
      <div className="abstract grid">
        {p.collaboration ? <div>
          <h2>Project overview</h2>
          <p>{p.summary}</p>
        </div> : <div><h2>Technology</h2><p>{p.technologies.join(", ")}</p></div>}
        <div><p>{p.description}</p><Outcomes project={p}/></div>
      </div>
      {p.journey && <section className="journey">
        <h2>{p.journey.title}</h2>
        <ol>{p.journey.steps.map(step => <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.detail}</p>
        </li>)}</ol>
      </section>}
      {secondary && process}
      {p.sections?.map(section => <section className="prose grid" key={section.title}>
        <h2>{section.title}</h2><p>{section.body}</p>
      </section>)}
      {p.collaboration && <section className="prose grid project-stack">
        <h2>Project technology</h2>
        <dl>{p.collaboration.tools.map(group => <div key={group.label}>
          <dt>{group.label}</dt>
          <dd>{group.items.join(", ")}</dd>
        </div>)}</dl>
      </section>}
      {p.media?.map(({caption,...image}) => <figure className="media" key={image.src}>
        <Image {...image} alt={image.alt} sizes="(max-width: 1000px) 90vw, 1200px"/>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>)}
    </article>
    <nav aria-label="Case studies" className="turn-page">
      {projects.length>1 && <a className="next" href={"/work/"+next.slug}>
        <span>Next project</span>{next.title} <Arrow direction="right"/>
      </a>}
      <a className="ink-link" href="/#work"><Arrow direction="left"/> Back to selected work</a>
    </nav>
  </main>;
}
