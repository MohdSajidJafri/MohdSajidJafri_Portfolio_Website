import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import { Arrow, Mark } from "./Marks";
import { Copy } from "./Copy";
import { ResumeLinks } from "./ResumeLinks";
import "@/styles/contact.css";

export function Contact() {
  const {email,name,links,resume} = profile;
  return <footer id="contact">
    <div className="wrap">
      <div className="closing">
        <svg className="signature" aria-hidden="true" viewBox="0 0 440 400" fill="none">
          {Array.from({length:48},(_,i) => <path key={i} pathLength={1}
            style={{ "--leaf": i, "--lag": i/47 } as CSSProperties}
            transform={`translate(${i*2.5} ${-i*.95}) rotate(${i*.54-14} 155 215)`}
            d="M240 147C198 72 65 100 65 160C65 247 243 168 243 256C243 331 113 354 69 288" stroke="currentColor" strokeWidth="1.65"/>)}
        </svg>
        <h2>Let’s <span>talk.</span></h2>
        <div className="reach">
          <a href={"mailto:"+email}>{email}</a>
          <Copy email={email}/>
        </div>
      </div>
      <nav className="social" aria-label="Profiles and resume">
        {Object.entries(links).map(([title,href]) => <a className="ink-link" key={title} href={href}>{title}<Arrow/></a>)}
        {resume && <ResumeLinks href={resume}/>}
      </nav>
      <div className="colophon">
        <Mark/><span>{name}</span>
        <a className="ink-link" href="#home">Back to top <Arrow direction="up"/></a>
      </div>
    </div>
  </footer>;
}
