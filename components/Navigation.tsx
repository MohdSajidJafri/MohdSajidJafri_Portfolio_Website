"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Arrow, Mark } from "./Marks";

const items = ["work", "experience", "about", "contact"];

export function Navigation({ name, resume }: {name: string; resume: string | null}) {
  const path = usePathname();
  const [current,setCurrent] = useState("");
  useEffect(() => {
    if (path !== "/") return;
    let frame = 0;
    function read() {
      frame = 0;
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight-3;
      const section = items.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight*.36).pop();
      setCurrent(end ? "contact" : section ?? "");
    }
    function update() { if (!frame) frame = requestAnimationFrame(read); }
    read();
    window.addEventListener("scroll",update,{ passive: true });
    window.addEventListener("resize",update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
    };
  },[path]);

  const active = path.startsWith("/work/") ? "work" : path === "/" ? current : "";
  return <header className="mast">
    <nav aria-label="Main" className="wrap">
      <a href="/#home" className="brand" aria-label={name + " home"}><Mark /></a>
      <div className="links">
        {items.slice(0,3).map(id => <a key={id} href={"/#"+id} aria-current={active===id ? "location" : undefined}>{id}</a>)}
        {resume && <a className="cv" href="/resume" target="_blank" rel="noopener noreferrer"
          aria-label="View resume (opens in a new tab)">Resume <Arrow /></a>}
      </div>
      <a className="talk" href="/#contact" aria-current={active==="contact" ? "location" : undefined}>Get in touch <Arrow /></a>
    </nav>
  </header>;
}
