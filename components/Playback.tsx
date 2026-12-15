// The same four examples as the WatchSync disclosures. No connection to
// a real room, clock or YouTube player is needed to explore the diagram.
const examples = [
  { source: "Host", action: "Requests pause", decision: "Pause accepted",
    left: "Participant", right: "Viewer", a: "Paused", b: "Paused" },
  { source: "Viewer", action: "Requests seek", decision: "Seek denied",
    left: "Host", right: "Participant", a: "Unchanged", b: "Unchanged" },
  { source: "Host", action: "Requests pause", decision: "Pause shared",
    left: "Participant", right: "Viewer", a: "Echo suppressed", b: "Paused" },
  { source: "Host", action: "Playing", decision: "Shared position",
    left: "Participant", right: "Viewer", a: "Drift corrected", b: "In sync" },
];
const overview = { source: "Client", action: "Playback request", decision: "Check permissions",
  left: "Participant", right: "Viewer", a: "Room state", b: "Room state" };

function Signal({ path, delay }: {path: string; delay: string}) {
  return <>
    <path className="wire" d={path}/>
    <path className="signal" d={path} pathLength="1" style={{animationDelay:delay}}/>
  </>;
}

export function Playback({stage}: {stage?: number}) {
  const step = stage === undefined ? overview : examples[stage] ?? overview;
  const denied = stage === 1;
  const branches = ["M100 0C100 32 50 8 50 40", "M100 0C100 32 150 8 150 40"];
  return <div className="relay" aria-hidden="true" key={stage ?? "overview"}>
    <div><strong>{step.source}</strong>{step.action}</div>
    <svg viewBox="0 0 200 40" preserveAspectRatio="none">
      <Signal path="M100 0V40" delay="0s"/>
    </svg>
    <div className="authority"><strong>Room server</strong>{step.decision}</div>
    <svg viewBox="0 0 200 40" preserveAspectRatio="none">
      {branches.map((path,i) => denied
        ? <path key={path} className="wire" d={path} strokeDasharray="4 6"/>
        : <Signal key={path} path={path} delay=".32s"/>)}
      {denied && <path className="stop" d="M96 4l8 8m0-8-8 8"/>}
      {stage===2 && <>
        <Signal path="M43 40Q43 15 76 11" delay=".75s"/>
        <path className="stop" d="M75 6l8 8m0-8-8 8"/>
      </>}
    </svg>
    <div className="receivers">
      {[step.left,step.right].map((name,i) => <div key={name}>
        <strong>{name}</strong>
        <span className="playhead" data-correct={stage===3 && i===0}/>
        {i===0 ? step.a : step.b}
      </div>)}
    </div>
  </div>;
}
