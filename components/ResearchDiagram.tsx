import type { CSSProperties } from "react";
import type { Comparison } from "@/content/profile";
import "@/styles/research.css";

// A schematic projection, never samples or scores from the research corpus.
// Each pair gives a horizontal position and a distance from the classifier.
// Depth slices have independent camera travel without per-point JS updates.
const slices = [
  [[-139,113],[-96,148],[-65,100],[-38,164],[-4,132],[40,156],[77,115],[98,138],[143,109],[175,82]],
  [[-173,88],[-107,101],[-71,132],[-31,88],[12,151],[48,111],[68,80],[123,126],[147,79],[189,103]],
  [[-122,136],[-86,80],[-44,112],[-19,145],[6,104],[36,78],[70,144],[107,94],[121,72],[163,112]],
];

function Messages({ flagged }: { flagged: boolean }) {
  const sign = flagged ? 1 : -1;
  return <g className={flagged ? "predicted-spam" : "predicted-clean"}>
    {slices.map((slice, depth) => (
      <g key={depth} className="cloud-slice" style={{"--z": depth-1} as CSSProperties}>
        {slice.map(([across, distance], index) => {
          const x = sign*across + (flagged ? 0 : 8*Math.sin(index*2+depth));
          const y = -sign*distance - .24*x + (flagged ? 0 : 7*Math.cos(index+depth));
          const exception = (depth===1 && index===(flagged ? 3 : 6)) ||
            (depth===2 && index===(flagged ? 8 : 1));
          const spam = flagged !== exception;
          // At the start of the scroll the messages sit in two sets of rows.
          const dx = (index-4.5)*32*sign - x;
          const dy = -(25+depth*20)*sign - y;
          return <g key={index} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
            <g className={`sample ${spam ? "spam" : "clean"}`}
              style={{"--dx":dx.toFixed(2)+"px","--dy":dy.toFixed(2)+"px"} as CSSProperties}>
              <circle r={4+depth*1.5}/>
              {exception && <circle className="exception" r={11+depth*1.5}
                style={{"--pass":(x+210)/480} as CSSProperties}/>}
            </g>
          </g>;
        })}
      </g>
    ))}
  </g>;
}

const lattice = [
  ...Array.from({length:13}, (_,i) => `M${i*30-180} -90v180`),
  ...Array.from({length:8}, (_,i) => `M-210 ${i*20-70}h420`),
].join("");

function Boundary({ id }: { id: string }) {
  return <svg className="decision-space" aria-hidden="true" focusable="false"
    width="600" height="400" viewBox="0 0 600 400" fill="none">
    <defs>
      <linearGradient id={id+"-plane"} x1="0" y1="0" x2="1" y2=".85">
        <stop stopColor="#122691"/>
        <stop offset=".46" stopColor="#2344f2"/>
        <stop offset="1" stopColor="#152fbd"/>
      </linearGradient>
      <linearGradient id={id+"-light"}>
        <stop stopColor="#afcbff" stopOpacity="0"/>
        <stop offset="1" stopColor="#afcbff" stopOpacity=".5"/>
      </linearGradient>
      <clipPath id={id+"-edge"}>
        <rect x="-210" y="-90" width="420" height="180"/>
      </clipPath>
    </defs>
    <g transform="translate(300 200)">
      <g className="decision-camera">
        <Messages flagged={false}/>
        <g className="decision-plane">
          <g transform="matrix(1 -.24 .75 .43 0 0)">
            <path d="M-210 90h420V-90" transform="translate(-4 5)" stroke="#162585" strokeWidth="6"/>
            <rect x="-210" y="-90" width="420" height="180" fill={`url(#${id}-plane)`}/>
            <path d={lattice} stroke="#b7caff" strokeOpacity=".48" strokeWidth="1"/>
            <path className="plane-outline" d="M-210 90V-90H210V90Z" pathLength="1" stroke="#bbcaff" strokeWidth="2"/>
            <g clipPath={`url(#${id}-edge)`}>
              <g className="plane-scan">
                <rect x="-84" y="-90" width="84" height="180" fill={`url(#${id}-light)`}/>
                <path d="M0 -90V90" stroke="#fff" strokeWidth="3"/>
              </g>
            </g>
          </g>
        </g>
        <Messages flagged/>
      </g>
    </g>
  </svg>;
}

export function ExperimentMatrix({ method }: { method: Comparison }) {
  return <table className="experiment-matrix">
    <caption>{method.corpus}</caption>
    <thead><tr>
      <th scope="col">Input</th>
      {method.representations.map(name => <th key={name} scope="col">{name}</th>)}
    </tr></thead>
    <tbody>{method.inputs.map(input => <tr key={input}>
      <th scope="row">{input}</th>
      {method.representations.map(name => <td key={name}>Tested</td>)}
    </tr>)}</tbody>
  </table>;
}

export function ResearchDiagram({ method, id }: { method: Comparison; id: string }) {
  return <figure className="method">
    <figcaption>
      <strong>{method.classifier}</strong>
      <span>Illustrative example</span>
    </figcaption>
    <div className="experiment-plot" aria-hidden="true">
      <Boundary id={id}/>
      <span className="predicted-label">Flagged</span>
      <span className="predicted-label negative">Not flagged</span>
    </div>
    <p className="plot-description">
      Each point represents a message. The classifier flags messages above the blue plane as spam.
      Filled points represent actual spam and hollow points represent other messages.
      Precision highlights flagged messages and circles the false alarms.
      Recall highlights actual spam and circles the missed messages.
    </p>
    <ul className="plot-key" aria-hidden="true">
      <li>Spam</li><li>Not spam</li><li>Decision boundary</li>
      <li className="false-alarm">False alarms</li>
      <li className="missed-spam">Missed spam</li>
    </ul>
    <fieldset className="metrics">
      <legend>Evaluation metrics</legend>
      <div className="metric-picker">
        {method.metrics.map(([metric, explanation], index) => (
          <label key={metric}>
            <input type="radio" name={id+"-metric"} value={metric} defaultChecked={index===0}
              aria-label={metric} aria-describedby={id+"-definition-"+index}/>
            <span>{metric}</span>
            <span id={id+"-definition-"+index} className="definition">{explanation}</span>
          </label>
        ))}
      </div>
    </fieldset>
  </figure>;
}
