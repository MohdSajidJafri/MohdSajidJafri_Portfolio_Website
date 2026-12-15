"use client";

import { useEffect, useRef, useState } from "react";
import type { mount } from "@/lib/viewer";

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof mount> | null>(null);
  const drag = useRef<{ id: number; x: number } | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !window.IntersectionObserver || !window.ResizeObserver) return;
    let cancelled = false;
    function restore() {
      viewer.current?.dispose();
      viewer.current = null;
      canvas?.previousElementSibling?.removeAttribute("hidden");
      if (canvas) canvas.style.opacity = "0";
      if (!cancelled) setReady(false);
    }
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      try {
        const { mount } = await import("@/lib/viewer");
        if (cancelled) return;
        viewer.current = mount(canvas,restore);
        setReady(true);
      } catch { restore(); }
    });
    near.observe(canvas);
    return () => { cancelled = true; near.disconnect(); restore(); };
  }, []);

  return <figure className="sculpture" aria-label="Sajid’s initial formed from 48 ultramarine layers">
    <div className="model">
      <img alt="A sculpted blue S made of curved, finely spaced sheets" width="1440" height="1440"
        src="/art/fold-1440.webp" srcSet="/art/fold-720.webp 720w, /art/fold-1440.webp 1440w"
        sizes="(max-width: 760px) 90vw, 48vw" fetchPriority="high" />
      <canvas aria-hidden="true" ref={ref} data-active={ready}
        onPointerDown={e => {
          if (!ready || !e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { id: e.pointerId, x: e.clientX };
        }}
        onPointerMove={e => {
          const p = drag.current;
          if (!p || p.id !== e.pointerId) return;
          viewer.current?.rotate((e.clientX-p.x)*5/e.currentTarget.clientWidth);
          p.x = e.clientX;
        }}
        onLostPointerCapture={() => { drag.current = null; }}
      />
    </div>
    <figcaption className="turner">
      {ready && <>
        <button aria-label="Turn sculpture left" onClick={() => viewer.current?.rotate(-Math.PI/4)}><Turn /></button>
        <span>Drag to rotate</span>
        <button className="turn-right" aria-label="Turn sculpture right" onClick={() => viewer.current?.rotate(Math.PI/4)}><Turn /></button>
        <button className="reset" aria-label="Reset sculpture rotation" onClick={() => viewer.current?.reset()}>Reset</button>
      </>}
    </figcaption>
  </figure>;
}

function Turn() {
  return <svg width="24" height="20" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M4 6c10-5 23 3 14 7-4 2-11 1-15-1m3-4-4 4 3 5"/>
  </svg>;
}
