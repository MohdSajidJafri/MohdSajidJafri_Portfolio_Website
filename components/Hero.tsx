import { profile } from "@/content/profile";
import { Clock } from "./Clock";
import { Arrow, Stripes } from "./Marks";
import { Sculpture } from "./Sculpture";

export function Hero() {
  const {city,country,role,timezone,links,intro,name} = profile;
  const last = name.lastIndexOf(" ");
  return <section className="hero wrap" aria-label="Introduction">
    <div className="poster">
      <div className="identity">
        <h1><span className="given">{name.slice(0,last)}</span> <br/><span className="family">{name.slice(last+1)}<span aria-hidden="true">.</span></span></h1>
        <p className="profession"><Stripes />{role}</p>
        <p className="intro">{intro}</p>
        <a href="#work" className="explore"><span><Arrow direction="down" /></span>Selected work</a>
      </div>
      <Sculpture />
    </div>
    <div className="imprint">
      <div>
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="4" ry="8.5"/><path d="M1.5 10h17"/>
        </svg>
        {city}, {country} <Clock zone={timezone}/>
      </div>
      <div>{[["GitHub",links.GitHub],["LinkedIn",links.LinkedIn]].map(([label,url]) => <a className="ink-link" href={url} key={label}>{label}<Arrow /></a>)}</div>
    </div>
  </section>;
}
