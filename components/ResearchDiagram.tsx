import type { Comparison } from "@/content/profile";

function Corpus() {
  return <svg className="corpus" viewBox="0 0 144 102" width="144" height="102"
    aria-hidden="true" fill="none" strokeLinejoin="round">
    {[2,1,0].map(level => <g key={level} transform={`translate(0 ${level*19})`}>
      <g className={["top-sheet","mid-sheet","back-sheet"][level]}>
        <path d="M8 28 72 3l64 25v5L72 59 8 33Z" fill="#172db5" stroke="#7990ff"/>
        <path d="M8 28 72 3l64 25-64 26Z" fill="currentColor" stroke="#adbeff"/>
        <path d="M72 54v5" stroke="#adbeff"/>
        {level === 0 && <path d="m50 30 17-11 7 3-17 11Zm10 4 17-11 7 3-17 11Zm10 4 17-11 7 3-17 11Z" fill="#f6f6f3"/>}
      </g>
    </g>)}
  </svg>;
}

// Fractions of each row, projected into a shared 400-unit grid. Keep a
// permanent hairline under each moving trace so every route stays legible.
function Branches({ stage, paths }: {
  stage: "split" | "encode" | "merge";
  paths: [number, number][];
}) {
  return <svg className={"strands "+stage} aria-hidden="true" viewBox="0 0 400 52" preserveAspectRatio="none">
    {paths.map(([from, to]) => {
      const curve = (dx: number) => `M${from+dx} 0 C${from+dx} 30 ${to+dx} 22 ${to+dx} 52`;
      return <g key={from}>
        <path className="thread" d={[-6,-3,0,3,6].map(curve).join("")} vectorEffect="non-scaling-stroke"/>
        <path className="trace" d={curve(0)} pathLength="1" vectorEffect="non-scaling-stroke"/>
        <path className="signal-tip" d={curve(0)} pathLength="1" vectorEffect="non-scaling-stroke"/>
      </g>;
    })}
  </svg>;
}

export function ResearchDiagram({ method, id }: { method: Comparison; id: string }) {
  return <figure className="method" aria-label="Spam classification experiment">
    <figcaption>
      <Corpus/>
      {method.corpus}
    </figcaption>
    <Branches stage="split" paths={[[190,100],[210,300]]}/>
    <div className="input-pair">
      {method.inputs.map(input => <div key={input}>
        <strong>{input}</strong>
        <Branches stage="encode" paths={[[182,100],[218,300]]}/>
        <ul role="list" aria-label={input + " representations"}>
          {method.representations.map(label => <li key={label}>{label}</li>)}
        </ul>
      </div>)}
    </div>
    <Branches stage="merge" paths={[[50,146],[150,182],[250,218],[350,254]]}/>
    <div className="classifier">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <path d="m2 24 22-22" stroke="currentColor" strokeWidth="1.6"/>
        <g fill="currentColor"><circle cx="5" cy="12" r="2.3"/><circle cx="10" cy="5" r="2.3"/></g>
        <g fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="16" cy="21" r="2.1"/><circle cx="21" cy="14" r="2.1"/></g>
      </svg>
      {method.classifier}
    </div>
    <fieldset className="metrics">
      <legend>Evaluation metrics</legend>
      <div className="metric-picker">
        {method.metrics.map(([metric, explanation], index) => (
          <label key={metric}>
            <input type="radio" name={id+"-metric"} defaultChecked={index===0}
              aria-label={metric} aria-describedby={id+"-definition-"+index}/>
            <span>{metric}</span>
            <span id={id+"-definition-"+index} className="definition">{explanation}</span>
          </label>
        ))}
      </div>
    </fieldset>
  </figure>;
}
