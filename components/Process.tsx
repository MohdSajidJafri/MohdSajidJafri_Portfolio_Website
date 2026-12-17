"use client";

import { useEffect, useState } from "react";
import type { Diagram, Project } from "@/content/projects";
import { Plate } from "./Plate";

export function Process({ stages, visual, id, textOnly, secondary }: {
  stages: NonNullable<Project["process"]>; visual?: Diagram; id: string; textOnly?: boolean; secondary?: boolean;
}) {
  const [active,setActive] = useState<number | undefined>(0);
  const [enhanced,enable] = useState(false);
  useEffect(() => enable(Boolean(visual && visual!=="aperture")), [visual]);
  return <section className={textOnly ? "process grid text-process" : "process grid"} aria-label="Process">
    {!textOnly && <figure>
      <div style={secondary ? undefined : {viewTransitionName:"plate-"+id}}><Plate visual={visual} stage={enhanced ? active : undefined}/></div>
      <figcaption>{visual==="playback" ? "Conceptual playback flow" : "Concept illustration"}{visual==="ledger" ? " · Illustrative values" : ""}{enhanced && <span aria-live="polite">{active === undefined ? "" : stages[active]?.title}</span>}</figcaption>
    </figure>}
    <div>
      <h2>{visual==="playback" ? "Inside a watch party" : "How it works"}</h2>
      <ol>{stages.map((step,i) => <li key={step.title}>
        <details name={"process-"+id} open={active===i} onToggle={event => {
          if (event.currentTarget.open) setActive(i);
          else setActive(previous => previous===i ? undefined : previous);
        }}>
          <summary><span>{String(i+1).padStart(2,"0")}</span>{step.title}</summary>
          <p>{step.detail}</p>
        </details>
      </li>)}</ol>
    </div>
  </section>;
}
