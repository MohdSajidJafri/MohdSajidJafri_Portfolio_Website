"use client";

import { usePathname } from "next/navigation";
import { Arrow, Mark } from "./Marks";

const items = ["work", "experience", "about"];

export function Navigation({ name, resume }: {name: string; resume: string | null}) {
  const path = usePathname();
  // On the homepage ScrollStory shares its section offsets with these links.
  const active = path.startsWith("/work/") ? "work" : "";
  return <header className="mast">
    <nav aria-label="Main" className="wrap">
      <a href="/#home" className="brand" aria-label={name + " home"}><Mark /></a>
      <div className="links">
        {items.map(id => <a key={id} href={"/#"+id} aria-current={active===id ? "location" : undefined}>{id}</a>)}
        {resume && <a className="cv" href="/resume" target="_blank" rel="noopener noreferrer"
          aria-label="View resume (opens in a new tab)">Resume <Arrow /></a>}
      </div>
      <a className="talk" href="/#contact">Get in touch <Arrow /></a>
    </nav>
  </header>;
}
