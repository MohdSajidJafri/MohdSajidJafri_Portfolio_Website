// Offline orthographic product illustration. Units are radii, +z points
// through the optical axis. All parts use the same lens and softboxes.
const W = 2880, H = W * .75;
const tilt = .62, lift = Math.sqrt(1 - tilt * tilt), unit = W / 2.08;
const tau = Math.PI * 2;
const { sin, cos, exp, max, min, abs } = Math;
const pixel = Buffer.alloc(W * H * 4);
const depth = new Float32Array(W * H);
const bell = x => exp(-x*x);
const blue = [34, 64, 253], ink = [10, 21, 116], alloy = [162, 187, 242];
const cobalt = [24, 48, 221], edge = [89, 133, 255], white = [220, 233, 255];

// Vertex shading in camera space. Broad cool key from the left, narrower
// opposing strip on polished edges, low bounce off the paper.
function vertex(r, a, z, normal, paint, ao = 1, twist = 0) {
  const x = r*cos(a), y = r*sin(a);
  const nx = cos(normal)*cos(a+twist), ny = cos(normal)*sin(a+twist), nz = sin(normal);
  const facing = tilt*nz - lift*ny;
  const side = 1-abs(nz);
  const key = max(0, -.71*nx - .24*ny + .66*nz);
  const rim = max(0, .87*nx + .4*ny + .29*nz);
  const gloss = 1.4*bell((nx+.72)/.17) + .86*bell((nx-.82)/.076) + .34*bell((nx-.34)/.3);
  const sweep = (x+.36*y+.46);
  const soft = bell(sweep/.59), band = bell(sweep/.19);
  const light = (.37 + .55*key + .19*rim + .16*max(0,facing) + .15*soft) * ao;
  const spec = (side*gloss*max(0,facing)*79 + (1-side)*(soft*35+band*19)
    + 58*max(0,key)**13 + 41*max(0,rim)**20 + 8*max(0,-nz)) * ao;
  return [W/2 + unit*x, H/2 - unit*(tilt*y+lift*z), tilt*z-lift*y,
    light*paint[0]+.84*spec, light*paint[1]+spec, light*paint[2]+spec];
}

function face(a,b,c) {
  const bx=b[0]-a[0], by=b[1]-a[1], cx=c[0]-a[0], cy=c[1]-a[1];
  const det=bx*cy-by*cx;
  if (abs(det)<1e-8) return;
  const x0=max(0,Math.floor(min(a[0],b[0],c[0]))), x1=min(W-1,Math.ceil(max(a[0],b[0],c[0])));
  const y0=max(0,Math.floor(min(a[1],b[1],c[1]))), y1=min(H-1,Math.ceil(max(a[1],b[1],c[1])));
  for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++) {
    const dx=x+.5-a[0], dy=y+.5-a[1];
    const v=(dx*cy-dy*cx)/det, w=(dy*bx-dx*by)/det, u=1-v-w;
    if (v<0 || w<0 || u<0) continue;
    const p=y*W+x, z=a[2]*u+b[2]*v+c[2]*w;
    if (depth[p]>=z) continue;
    depth[p]=z;
    for (let k=0;k<3;k++) pixel[p*4+k]=Math.min(255,Math.round(a[3+k]*u+b[3+k]*v+c[3+k]*w));
    pixel[p*4+3]=255;
  }
}

function sweep(n, section) {
  let last = section(0);
  for (let i=1;i<=n;i++) {
    const next = section(i/n);
    for(let j=1;j<next.length;j++) {
      face(last[j-1],last[j],next[j]);
      face(last[j-1],next[j],next[j-1]);
    }
    last=next;
  }
}

const up = Math.PI/2;
// Revolve a beveled cross section. The inside wall darkens into the bore.
function ring(inner, outer, z, height, paint, bevel=.008, strength=1) {
  const top=z+height/2, bottom=z-height/2;
  sweep(480, t=>{
    const a=t*tau;
    const point=(r,h,n,ao)=>vertex(r,a,h,n,paint,ao*strength);
    return [
      point(inner,bottom,Math.PI,.34),point(inner,top-bevel,Math.PI,.78),
      point(inner+bevel*.3,top-bevel*.3,up*1.5,1.15),point(inner+bevel,top,up,1),
      point(outer-bevel,top,up,1),point(outer-bevel*.3,top-bevel*.3,up*.62,1.27),
      point(outer,top-bevel,0,1),point(outer,bottom+bevel,0,.77),
      point(outer-bevel,bottom,-up*.55,.57)
    ];
  });
}

// Flat radial inlays, with constant angular width and optional rake.
function etch(count, r0, r1, z, width, paint, rake=0, offset=0) {
  for (let i=0;i<count;i++) {
    const a = offset+i*tau/count;
    sweep(4,t => [r0,r1].map((r,j)=>vertex(r,a+t*width+rake*j,z,up,paint)));
  }
}

// Swept blades with separate polished leading edges, broad cambered
// faces, cut ends and deep returns. The inclination changes along the vane.
function blades(count, inner, outer, height, skew, coverage, paint) {
  const pitch=tau/count;
  for(let i=0;i<count;i++) {
    const point=(t,u,h,n,shade,twist=0)=>{
      const r=inner+(outer-inner)*t;
      const a=(i+u*coverage)*pitch+skew*t*(1.35-.35*t);
      const z=height*(h-.5)+.012*sin(u*Math.PI);
      return vertex(r,a,z,n,paint,shade,twist);
    };
    sweep(48,t=>[
      point(t,0,0,0,.38,-up),point(t,0,.97,0,.86,-up),
      point(t,.038,1,up*.61,1.37,-up),point(t,.12,1,up,.99),
      point(t,.86,1,up,.71),point(t,1,.96,0,.78,up),point(t,1,0,0,.28,up),
    ]);
    for(const t of [0,1]) sweep(12,u=>[
      point(t,u,0,0,.45,t?0:Math.PI),point(t,u,.93,0,.91,t?0:Math.PI),
      point(t,u,.986,.67,1.23,t?0:Math.PI)
    ]);
  }
}

function base() {
  ring(.47,.87,-.092,.06,ink,.022);
  ring(.44,.988,-.019,.15,blue,.042);
  ring(.45,.983,.067,.021,edge);
  ring(.46,.95,.084,.018,ink);
  ring(.45,.91,.1,.028,cobalt);
  for (const r of [.51,.54,.79,.82,.85]) ring(r,r+.009,.115,.004,edge,.001);
  etch(48,.58,.74,.116,.058,ink,.12);
}
function bridge() {
  ring(.798,.938,0,.067,alloy);
  ring(.87,.94,-.007,.017,ink,.003);
  ring(.36,.493,0,.08,edge);
  ring(.369,.398,.04,.008,white,.003);
  blades(6,.485,.804,.047,.43,.32,alloy);
  etch(48,.825,.884,.035,.015,ink);
}
function rotor() {
  ring(.298,.459,0,.313,ink,.022);
  ring(.31,.452,.151,.042,blue);
  ring(.332,.344,.174,.006,alloy,.002);
  ring(.399,.408,.173,.004,edge,.001);
  blades(48,.448,.959,.294,.52,.66,blue);
  ring(.79,.925,-.144,.034,cobalt);
}
function iris() {
  ring(.727,.968,0,.078,blue,.014);
  ring(.91,.97,-.012,.014,edge,.003);
  ring(.71,.755,.027,.039,alloy,.012);
  blades(12,.277,.721,.043,.84,.984,cobalt);
  ring(.26,.31,.004,.059,ink);
  ring(.269,.289,.035,.009,edge,.003);
  etch(96,.849,.89,.041,.009,white);
  etch(12,.798,.889,.042,.014,alloy);
}
function shell() {
  ring(.567,.979,-.091,.054,ink,.018);
  ring(.56,1,-.019,.128,cobalt,.018);
  ring(.925,.998,.042,.014,edge,.004);
  ring(.55,.994,.076,.075,blue,.026);
  ring(.537,.587,.093,.045,ink,.01);
  ring(.539,.557,.117,.007,alloy,.003);
  ring(.59,.935,.114,.017,blue,.006);
  for (const r of [.617,.63,.904,.944]) ring(r,r+.004,.123,.002,cobalt,.0008,.76);
  // A fine registration scale around the bore and three inlaid slashes
  // on the face in the same proportions as the role mark.
  etch(120,.643,.671,.124,.006,edge);
  etch(12,.642,.695,.125,.011,white);
  for (const offset of [-.082,0,.082]) etch(1,.726,.866,.125,.05,white,.072,-1.97+offset);
}

export function render(draw) {
  pixel.fill(0);
  depth.fill(-Infinity);
  draw();
  return { data: pixel, raw: {width: W, height: H, channels: 4} };
}

export const parts = {base, bridge, rotor, iris, shell};
