import type { Diagram } from "@/content/projects";
import { Playback } from "./Playback";

const range = (count: number) => Array.from({ length:count },(_,i) => i);

// One continuous SVG path definition per waveform instead of 245 nodes.
const waveforms = range(7).map(i => range(35).map(j => {
  const h = 8+Math.abs(Math.sin(j*.31+i*.66))*90*(.5+.5*Math.cos(j*.12+i));
  return `M${j*4+2} ${(126-h).toFixed(2)}v${(2*h).toFixed(2)}`;
}).join(""));

// The tilted planes are time slices of one vertical video.
function Frames({ stage }: {stage?: number}) {
  return <g>
    {range(7).map(i => {
      const active = i === stage;
      const x = 78+i*81;
      return <g className="plane" key={i} transform={`translate(${x} ${195-i*15-(active?28:0)}) skewY(19)`}>
        <rect width="141" height="252" fill={active ? "#fff" : "#0b1487"} stroke="#a8beff" strokeWidth="1.5"/>
        <path fill={active?"#c8d8ff":"#3757ff"} d="M0 0h141v252z"/>
        <path d={waveforms[i]} stroke={active ? "#233feb" : "#eff3ff"} strokeWidth="1.9"/>
        <path d="M10 26V10h16m89 0h16v16M10 226v16h16m89 0h16v-16" fill="none" stroke={active?"#233feb":"white"} strokeWidth="1.8"/>
      </g>;
    })}
  </g>;
}

function Floors({ stage }: {stage?: number}) {
  const pins = [[-58,0],[40,-20],[78,37],[-114,42],[8,54],[-70,-64],[120,-22]];
  return <g transform="translate(380 340)">
    {range(3).map(i => <g key={i} className="plane" transform={`translate(0 ${-i*110-(stage===i?22:0)})`}>
      <path fill="#819afb" stroke="#1b39ce" d="M-245 0 0 109 245 0v12L0 121-245 12Z"/>
      <path fill={i===stage?"#fff":"#eff3ff"} fillOpacity=".88" stroke="#1735cf" strokeWidth="2" d="M-245 0 0-109 245 0 0 109Z"/>
      {range(9).map(j => <path key={j} d={`M${-245+j*24.5} ${-j*10.9}l245 109M${245-j*24.5} ${-j*10.9}l-245 109`} stroke="#99affd" fill="none" />)}
      <path d={i===0?"M-114 42-58 0 40-20 78 37":i===1?"M-70-64 -58 0 8 54 78 37":"M-58 0 40-20 120-22"} stroke="#1e3eee" strokeWidth="3" fill="none"/>
      {pins.map(([x,y],k) => <g transform={`translate(${x} ${y})`} key={k}>
        {i<2 && (k===0 || k===1) && <path d="M0 0v-110" stroke="#2140f2" strokeDasharray="5 4" strokeWidth="2"/>}
        <ellipse rx="19" ry="8" fill="#193eff" opacity=".22"/>
        <circle cy="-6" r={k<2?11:7} fill={k<2?"#1938df":"#718bff"} stroke="#fff" strokeWidth="2"/>
      </g>)}
    </g>)}
  </g>;
}

function Ledger({stage}: {stage?: number}) {
  return <g transform="translate(104 374) skewY(-9)">
    {range(44).map(i => {
      const h = 92+i*3.1+58*Math.sin(i*.23)+23*Math.cos(i*.33);
      const active = Math.floor(i/11)===stage;
      return <g className="plane" key={i} transform={`translate(${i*11.3} ${active?-26:0})`}>
        <path d={`M0 0v-${h}l70 50v${h}Z`} fill={active?"#849bff":"#1927af"} stroke="#101539" />
        <path d={`M${0} -${h}h8l70 50h-8Z`} fill={active?"#fff":"#cbd5ff"}/>
        <path d={`M70 50h8v-${h}h-8Z`} fill={active?"#fff":i<22?"#4460ff":"#879bff"}/>
        <path d={`M70 ${50-h*.64}h8`} stroke="#fff" strokeWidth="4"/>
      </g>;
    })}
  </g>;
}

const illustrations = { pipeline: Frames, network: Floors, ledger: Ledger };

export function Plate({ visual="aperture", stage }: {visual?: Diagram; stage?: number}) {
  if (visual==="playback") return <Playback stage={stage}/>;
  if (visual==="aperture") return <div className="plate aperture"><img src="/art/aperture.webp" width="790" height="790" alt="" loading="lazy"/></div>;
  const Illustration = illustrations[visual];
  return <div className={"plate "+visual} aria-hidden="true">
    <svg viewBox="0 0 760 520" fill="none"><Illustration stage={stage}/></svg>
  </div>;
}
