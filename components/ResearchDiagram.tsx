import type { Comparison } from "@/content/profile";

// A branch occupies the same fraction of the drawing as its HTML label.
// Each strand has its own endpoints, so the fan keeps its width at any size.
function Branches({ paths }: { paths: [number, number][] }) {
  return <svg className="strands" aria-hidden="true" viewBox="0 0 400 52" preserveAspectRatio="none">
    {paths.map(([from, to], index) => <g key={index}>
      {[-2, -1, 0, 1, 2].map(strand => {
        const x = from + strand * 4;
        const endX = to + strand * 4;
        return <path key={strand} d={`M${x} 0 C${x} 26 ${endX} 26 ${endX} 52`}
          vectorEffect="non-scaling-stroke" opacity={1 - Math.abs(strand) * .28}/>;
      })}
    </g>)}
  </svg>;
}

export function ResearchDiagram({ method, id }: { method: Comparison; id: string }) {
  return <figure className="method" aria-label="Spam classification experiment">
    <figcaption>
      <svg width="29" height="26" viewBox="0 0 29 26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="m2 8 12.5-6L27 8l-12.5 6zM2 13l12.5 6L27 13M2 18l12.5 6L27 18"/>
      </svg>
      {method.corpus}
    </figcaption>
    <Branches paths={[[190,100],[210,300]]}/>
    <div className="input-pair">
      {method.inputs.map(input => <div key={input}>
        <strong>{input}</strong>
        <Branches paths={[[182,100],[218,300]]}/>
        <ul role="list" aria-label={input + " representations"}>
          {method.representations.map(label => <li key={label}>{label}</li>)}
        </ul>
      </div>)}
    </div>
    <Branches paths={[[50,146],[150,182],[250,218],[350,254]]}/>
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
