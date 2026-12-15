"use client";

import { Arrow, Stripes } from "@/components/Marks";

export default function ErrorPage({reset}: {error:Error & {digest?:string}; reset:()=>void}) {
  return <main className="wrap message" id="main">
    <Stripes/>
    <h1>This page couldn’t load</h1>
    <p>Try loading this section again or return to the homepage.</p>
    <button className="talk" onClick={reset}>Try again</button>
    <a className="ink-link" href="/"><Arrow direction="left"/> Home</a>
  </main>;
}
