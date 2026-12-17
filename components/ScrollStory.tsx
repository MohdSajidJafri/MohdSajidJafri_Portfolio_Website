"use client";

import { useEffect } from "react";
import { aperture, ease } from "@/lib/aperture";
import "@/styles/scroll.css";

type Quality = "still" | "balanced" | "enhanced";
type Preferences = Navigator & {
  deviceMemory?: number;
  connection?: EventTarget & {saveData?: boolean};
};

function quality(reduced: boolean, wide: boolean): Quality {
  const { deviceMemory: memory, hardwareConcurrency: cores, connection } = navigator as Preferences;
  if (reduced || connection?.saveData || !window.ResizeObserver ||
      !window.CSS?.supports("position", "sticky") || !CSS.supports("height","1svh") ||
      (memory && memory <= 2 && cores && cores <= 2)) return "still";
  // Missing or modest hardware hints default to the simpler treatment.
  const headroom = (cores >= 8 || (memory ?? 0) >= 8) && !(cores && cores <= 4) && !(memory && memory <= 4);
  return wide && headroom ? "enhanced" : "balanced";
}

function set(node: HTMLElement, name: string, value: number) {
  const next = value.toFixed(4);
  if (node.style.getPropertyValue(name) !== next) node.style.setProperty(name, next);
}

function connect(main: HTMLElement, hero: HTMLElement, mast: HTMLElement, contact: HTMLElement) {
  const cover = aperture(hero);
  const sheet = hero.querySelector<HTMLElement>(".cover-sheet")!;
  const rail = hero.querySelector<HTMLElement>(".optics-track")!;
  const optics = hero.querySelector<HTMLElement>(".optics")!;
  const heading = document.getElementById("selected");
  const sections = ["work","experience","about","contact"].flatMap(id => {
    const element = document.getElementById(id);
    const link = mast.querySelector<HTMLAnchorElement>(`a[href="/#${id}"]`);
    return element && link ? [{element,link,top:0}] : [];
  });
  const scenes = Array.from(main.querySelectorAll<HTMLElement>(".work-scene"), track => ({
    track, panel:track.querySelector<HTMLElement>(".feature")!,
    height:0, hold:0, rest:0, top:0, state:0,
  }));
  const diagrams = Array.from(main.querySelectorAll<HTMLElement>(".research .method"), figure => ({
    figure, start:0, travel:1, progress:-1,
  }));
  const motion = matchMedia("(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)");
  const wide = matchMedia("(min-width: 961px) and (pointer: fine)");
  const portrait = matchMedia("(max-width: 600px), (max-width: 960px) and (orientation: portrait)");
  const stacked = matchMedia("(max-width: 900px)");
  const connection = (navigator as Preferences).connection;
  let mode: Quality;
  let frame = 0, dirty = true, active = -1;
  let vertical = false, singleColumn = false;
  let screen = 0, bar = 0, bottom = 0, start = 0, length = 1;
  let headingTop = 0, endDistance = 1, contactTop = 0;

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(update);
  }
  function resize() {
    dirty = true;
    schedule();
  }
  function measure(y: number) {
    // Cache document coordinates of the untransformed tracks. The scroll
    // path reads only scrollY, including when a disclosure changes height.
    const top = (el: HTMLElement) => el.getBoundingClientRect().top + y;
    screen = window.innerHeight;
    bottom = document.documentElement.scrollHeight - screen;
    for (const s of sections) s.top = top(s.element);
    if (mode === "still") return;

    cover.measure();
    vertical = portrait.matches;
    singleColumn = stacked.matches;
    bar = getComputedStyle(mast).position === "sticky" ? mast.offsetHeight : 0;
    const available = Math.max(1,screen - bar);
    headingTop = heading ? top(heading) : 0;
    contactTop = top(contact);
    endDistance = Math.max(1, Math.min(contact.offsetHeight*.92, available*(singleColumn ? .69 : .83)));
    const dock = Math.min(bar, screen - sheet.offsetHeight);
    if (vertical) {
      const padding = getComputedStyle(rail);
      const pad = parseFloat(padding.paddingTop);
      const inset = parseFloat(getComputedStyle(optics).top);
      const rest = top(rail) + pad - (Number.isFinite(inset) ? inset : bar);
      const hold = Math.max(0, rail.clientHeight - pad - parseFloat(padding.paddingBottom) - optics.offsetHeight);
      start = Math.max(0,rest - .24*available);
      length = Math.max(1,rest + hold + .37*available - start);
    } else {
      start = Math.max(0,top(hero)-mast.offsetHeight);
      length = Math.max(.78*available,hero.offsetHeight-sheet.offsetHeight + .42*available);
    }
    for (const scene of scenes) {
      scene.top = top(scene.track);
      scene.height = scene.panel.offsetHeight;
      const room = available - scene.height;
      scene.hold = room >= 48 ? Math.max(0,scene.track.offsetHeight - scene.height) : 0;
      scene.rest = bar + Math.max(0,room*.48);
    }
    // Measure the still frame, so transforming the points and the boundary
    // never changes the scroll distance, even with the setup expanded.
    for (const diagram of diagrams) {
      const height = diagram.figure.offsetHeight;
      diagram.start = top(diagram.figure) - screen + Math.min(.23*available,.32*height);
      diagram.travel = Math.max(1,.61*height,Math.min(.71*available,.39*available + .4*height));
    }

    // All measurements precede any style writes.
    sheet.style.setProperty("--dock", dock+"px");
    for (const {track,hold,rest} of scenes) {
      if (hold) track.style.setProperty("--rest",rest+"px");
      else track.style.removeProperty("--rest");
    }
  }

  function update() {
    frame = 0;
    if (document.hidden) return;
    const y = window.scrollY;
    if (dirty) measure(y);
    let next = -1;
    for (let i=0;i<sections.length;i++) {
      if (sections[i].top <= y+screen*.36) next=i;
    }
    if (y >= bottom-3) next = sections.length-1;
    if (next !== active) {
      sections[active]?.link.removeAttribute("aria-current");
      sections[next]?.link.setAttribute("aria-current","location");
      active = next;
    }
    if (mode === "still") { dirty=false; return; }

    cover.pose((y-start)/length,vertical,mode==="enhanced",dirty);
    if (heading) set(heading,"--gather",1-ease((y+screen-headingTop)/(.46*screen)));
    for (const scene of scenes) {
      const {track,height,rest,top,hold} = scene;
      const travel = y+screen-top;
      const state = travel <= 0 ? -1 : y > top+height+hold ? 1 : 0;
      if (!dirty && state && scene.state === state) continue;
      scene.state = state;
      const approach = Math.max(1,singleColumn ? .61*(screen-bar) : screen-rest);
      set(track,"--opening",1-ease(travel/(.84*approach)));
      set(track,"--settling",1-ease((travel-.48*approach)/(.52*approach+hold*.86)));
      set(track,"--release",ease((rest-hold-top+y)/Math.max(1,height*.84)));
      set(track,"--sequence",ease(travel/(approach+hold*.76)));
    }
    for (const diagram of diagrams) {
      const p = Math.min(1, Math.max(0,(y-diagram.start)/diagram.travel));
      if (diagram.progress === p) continue;
      diagram.progress = p;
      const unfold = ease((p-.26)/.49);
      set(diagram.figure,"--scatter",ease(p/.58));
      set(diagram.figure,"--unfold",unfold);
      set(diagram.figure,"--scan",ease((p-.53)/.45));
      if (mode === "enhanced") {
        set(diagram.figure,"--drift",1-ease(p));
        set(diagram.figure,"--lift-plane",4*unfold*(1-unfold));
      }
    }
    set(contact,"--resolve",ease((y+screen-contactTop)/endDistance));
    dirty=false;
  }

  function clear() {
    cover.clear();
    sheet.style.removeProperty("--dock");
    heading?.style.removeProperty("--gather");
    contact.style.removeProperty("--resolve");
    for (const diagram of diagrams) {
      diagram.progress = -1;
      for (const key of ["--scatter","--unfold","--scan","--drift","--lift-plane"]) {
        diagram.figure.style.removeProperty(key);
      }
    }
    for (const {track} of scenes) {
      for (const key of ["--rest","--opening","--settling","--release","--sequence"]) {
        track.style.removeProperty(key);
      }
    }
  }
  function configure() {
    const next = quality(motion.matches,wide.matches);
    if (mode === next) return;
    mode = next;
    main.dataset.quality = mode;
    if (mode === "still") clear();
    else for (const diagram of diagrams) diagram.progress = -1;
    resize();
  }
  function visibility() {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else resize();
  }

  const observer = window.ResizeObserver ? new ResizeObserver(resize) : null;
  for (const node of [hero,sheet,rail,mast,...sections.map(s=>s.element),...scenes.flatMap(s=>[s.track,s.panel]),...diagrams.map(d=>d.figure)]) {
    observer?.observe(node);
  }
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",resize);
  window.addEventListener("pageshow",resize);
  document.addEventListener("visibilitychange",visibility);
  document.fonts?.addEventListener("loadingdone",resize);
  motion.addEventListener?.("change",configure);
  wide.addEventListener?.("change",configure);
  connection?.addEventListener?.("change",configure);
  configure();

  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener("scroll",schedule);
    window.removeEventListener("resize",resize);
    window.removeEventListener("pageshow",resize);
    document.removeEventListener("visibilitychange",visibility);
    document.fonts?.removeEventListener("loadingdone",resize);
    motion.removeEventListener?.("change",configure);
    wide.removeEventListener?.("change",configure);
    connection?.removeEventListener?.("change",configure);
    sections[active]?.link.removeAttribute("aria-current");
    delete main.dataset.quality;
    clear();
  };
}

export function ScrollStory() {
  useEffect(() => {
    const main = document.getElementById("main");
    const hero = document.querySelector<HTMLElement>(".hero");
    const mast = document.querySelector<HTMLElement>(".mast");
    const contact = document.getElementById("contact");
    if (main && hero && mast && contact) return connect(main,hero,mast,contact);
  },[]);
  return null;
}
