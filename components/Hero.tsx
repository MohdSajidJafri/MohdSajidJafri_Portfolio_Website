import { profile } from "@/content/profile";
import { Clock } from "./Clock";
import { Arrow, Stripes } from "./Marks";

const parts = ["base", "bridge", "rotor", "iris", "shell"];
const sizes = "(max-width: 600px) min(76vw, max(240px, 44svh), 384px), (max-width: 960px) and (orientation: portrait) min(44svh, 384px), (max-height: 640px) min(39vw, 51svh), min(39vw, 58svh, 672px), 40vw";
const still = "(scripting: none), (prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)";
// In static media only the outer picture requests an asset. The other
// sources prevent the HTML preload scanner fetching the underlying plates.
const empty = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1'%20height='1'/%3E";

function Aperture() {
  return <div className="optics-track">
    <div className="optics">
      <div className="mechanism" aria-hidden="true">
        <div className="assembly">
          {parts.map(part => <picture key={part}>
            <source media={still} srcSet={part === "shell" ? "/art/aperture.webp" : empty}/>
            <img className={part} alt="" draggable={false}
              width={720} height={540} src={`/art/${part}-720.webp`}
              srcSet={[432,720,1120,1440].map(w => `/art/${part}-${w}.webp ${w}w`).join(", ")}
              sizes={sizes} fetchPriority={part === "shell" ? "high" : "auto"}/>
          </picture>)}
        </div>
        <svg className="leaders" width="100%" height="100%" fill="none" focusable="false">
          {profile.principles.map(({title}) => <g key={title}>
            <path pathLength="1"/>
            <circle r="4"/>
          </g>)}
        </svg>
      </div>
      <ol className="principles" role="list" aria-label="My engineering principles">
        {profile.principles.map(({title,phrase},index) => <li key={title}>
          <div>
            <span className="principle-number" aria-hidden="true">
              {String(index+1).padStart(2,"0")}<span> / {String(profile.principles.length).padStart(2,"0")}</span>
            </span>
            <strong>{title}</strong>
            <p>{phrase}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </div>;
}

export function Hero() {
  const {city,country,role,timezone,links,headline,intro,name} = profile;
  const last = name.lastIndexOf(" ");
  return <section className="hero wrap" aria-label="Introduction">
    <div className="cover-sheet">
      <div className="poster">
        <div className="identity">
          <h1><span className="given">{name.slice(0,last)}</span> <br/><span className="family">{name.slice(last+1)}<span aria-hidden="true">.</span></span></h1>
          <p className="profession"><Stripes />{role}</p>
          <div className="thesis">
            <p className="headline">{headline}</p>
            <p className="intro">{intro}</p>
          </div>
          <a href="#work" className="explore"><span><Arrow direction="down" /></span>Selected work</a>
        </div>
        <Aperture />
      </div>
      <div className="imprint">
        <div>
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3">
            <circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="4" ry="8.5"/><path d="M1.5 10h17"/>
          </svg>
          {city}, {country} <Clock zone={timezone}/>
        </div>
        <div>{[["GitHub",links.GitHub],["LinkedIn",links.LinkedIn]].map(([label,url]) => <a className="ink-link" href={url} key={label}>{label}<Arrow/></a>)}</div>
      </div>
    </div>
  </section>;
}
