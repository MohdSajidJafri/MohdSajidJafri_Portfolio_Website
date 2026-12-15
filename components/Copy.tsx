"use client";

import { useEffect, useRef, useState } from "react";

export function Copy({ email }: { email: string }) {
  const [ready,setReady] = useState(false);
  const [status,setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    setReady(Boolean(navigator.clipboard?.writeText));
    return () => clearTimeout(timer.current);
  },[]);
  if (!ready) return null;
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address to copy it manually.");
    }
    timer.current = window.setTimeout(() => setStatus(""),4500);
  }
  return <>
    <button className="copy" aria-label="Copy email address" title="Copy email address" onClick={copy}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
        {status==="Email copied" ? <path d="m3 13 6 6L21 5"/> : <>
          <rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>
        </>}
      </svg>
    </button>
    <span role="status" className="feedback">{status}</span>
  </>;
}
