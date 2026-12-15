"use client";

import { useEffect } from "react";
import "@/styles/scroll.css";

function clamp(x: number) {
  return Math.max(0, Math.min(1, x));
}

function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

// Keep one small, local set of CSS inputs per scene. At rest and outside
// the viewport the values stop changing, so the scene costs no style writes.
function set(node: HTMLElement, name: string, value: number) {
  const next = value.toFixed(4);
  if (node.style.getPropertyValue(name) === next) return false;
  node.style.setProperty(name, next);
  return true;
}

function connect(hero: HTMLElement, mast: HTMLElement, contact: HTMLElement) {
  const heading = document.querySelector<HTMLElement>("#selected");
  const scenes = Array.from(document.querySelectorAll<HTMLElement>("#work .work-scene"), track => ({
    track,
    panel: track.querySelector<HTMLElement>(".feature")!,
    height: 0, hold: 0, rest: 0, top: 0,
  }));
  let frame = 0;
  let dirty = true;
  let screen = 0, bar = 0, coverHeight = 0, endDistance = 0;
  let stacked = false;

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(update);
  }

  function resize() {
    dirty = true;
    schedule();
  }

  function measure() {
    screen = window.innerHeight;
    stacked = matchMedia("(max-width: 900px)").matches;
    bar = getComputedStyle(mast).position === "sticky" ? mast.offsetHeight : 0;
    coverHeight = Math.max(1, hero.offsetHeight);
    endDistance = Math.max(1, Math.min(contact.offsetHeight * .92, (screen-bar) * (stacked ? .69 : .83)));
    for (const scene of scenes) {
      const height = scene.panel.offsetHeight;
      // The track reserves the same space before hydration. Only pin
      // compositions that fit in full below the actual navigation bar.
      const room = screen - bar - height;
      const hold = room >= 48 ? scene.track.offsetHeight - height : 0;
      scene.height = height;
      scene.hold = Math.max(0, hold);
      scene.rest = bar + Math.max(0, room * .48);
    }
  }

  function update() {
    frame = 0;
    if (document.hidden) return;
    if (dirty) measure();

    // All positions come from untransformed ancestors. Never derive the
    // next pose from the previous frame or from an already sticky panel.
    const offset = mast.offsetHeight - hero.getBoundingClientRect().top;
    const headingTop = heading?.getBoundingClientRect().top ?? 0;
    const remaining = screen - contact.getBoundingClientRect().top;
    for (const scene of scenes) scene.top = scene.track.getBoundingClientRect().top;

    const turn = clamp(offset / (.81 * coverHeight));
    if (set(hero, "--fold", turn * (1.65 - .65 * turn))) hero.dispatchEvent(new Event("unfold"));
    if (heading) set(heading, "--gather", 1 - smooth((screen - headingTop) / (.46 * screen)));
    for (const {track, height, rest, top, hold} of scenes) {
      if (dirty) {
        if (hold) track.style.setProperty("--rest", rest + "px");
        else track.style.removeProperty("--rest");
      }
      // On a phone the image sits above the text. Finish unveiling it
      // while it is still centred, regardless of the length of the copy.
      const approach = Math.max(1, stacked ? .61 * (screen - bar) : screen - rest);
      const travel = screen - top;
      const entry = clamp(travel / approach);
      const settle = smooth((travel - .48 * approach) / (.52 * approach + hold * .86));
      const release = smooth((rest - hold - top) / Math.max(1, height * .84));
      set(track, "--opening", 1 - smooth(entry / .84));
      set(track, "--settling", 1 - settle);
      set(track, "--release", release);
      set(track, "--sequence", smooth(travel / (approach + hold * .76)));
    }
    set(contact, "--resolve", smooth(remaining / endDistance));
    dirty = false;
  }

  const observer = new ResizeObserver(resize);
  for (const node of [hero, mast, contact, document.documentElement, ...scenes.flatMap(s => [s.track,s.panel])]) {
    observer.observe(node);
  }
  window.addEventListener("scroll", schedule, {passive:true});
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  document.addEventListener("visibilitychange", resize);
  document.fonts?.addEventListener("loadingdone", resize);
  update();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pageshow", resize);
    document.removeEventListener("visibilitychange", resize);
    document.fonts?.removeEventListener("loadingdone", resize);
    hero.style.removeProperty("--fold");
    hero.dispatchEvent(new Event("unfold"));
    heading?.style.removeProperty("--gather");
    for (const {track} of scenes) {
      for (const key of ["--rest", "--opening", "--settling", "--release", "--sequence"]) {
        track.style.removeProperty(key);
      }
    }
    contact.style.removeProperty("--resolve");
  };
}

export function ScrollStory() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const mast = document.querySelector<HTMLElement>(".mast");
    const contact = document.getElementById("contact");
    if (!hero || !mast || !contact || !window.ResizeObserver) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let disconnect: (() => void) | undefined;
    const refresh = () => {
      disconnect?.();
      disconnect = motion.matches ? connect(hero, mast, contact) : undefined;
    };
    refresh();
    motion.addEventListener("change", refresh);
    return () => {
      motion.removeEventListener("change", refresh);
      disconnect?.();
    };
  }, []);
  return null;
}
