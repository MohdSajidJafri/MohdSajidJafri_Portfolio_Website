"use client";

import { useEffect, useState } from "react";

export function Clock({ zone }: { zone: string }) {
  const [time,setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US",{ timeZone:zone, hour:"2-digit",minute:"2-digit",hour12:true });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update,15000);
    return () => clearInterval(timer);
  },[zone]);
  return <span className="clock">{time} IST</span>;
}
