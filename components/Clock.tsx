"use client";

import { useEffect, useRef, useState } from "react";

export function Clock({ zone }: { zone: string }) {
  const [time,setTime] = useState("");
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US",{ timeZone:zone, hour:"2-digit",minute:"2-digit",hour12:true });
    let visible = !window.IntersectionObserver;
    let timer: number | undefined;
    const update = () => {
      clearTimeout(timer);
      if (!visible || document.hidden) return;
      const now = Date.now();
      setTime(formatter.format(now));
      timer = window.setTimeout(update,60000-now%60000);
    };
    const observer = window.IntersectionObserver ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }) : null;
    if (ref.current) observer?.observe(ref.current);
    document.addEventListener("visibilitychange",update);
    update();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange",update);
      clearTimeout(timer);
    };
  },[zone]);
  return <span ref={ref} className="clock">{time} IST</span>;
}
