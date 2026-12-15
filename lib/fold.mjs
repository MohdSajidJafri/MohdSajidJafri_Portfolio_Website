// Orthographic model shared by the offline print and the optional WebGL viewer.
// Each leaf is a swept, bevelled S. The spine twists through the stack.
const { sin, cos, hypot, pow, max, min } = Math;
const spine = [
  [[.56,.55],[.35,.9],[-.56,.88],[-.56,.39]],
  [[-.56,.39],[-.56,-.16],[.56,.16],[.56,-.39]],
  [[.56,-.39],[.56,-.88],[-.35,-.9],[-.56,-.55]],
];

function section(t) {
  const i = min(Math.floor(t), 2), u = t-i, v = 1-u;
  const [a,b,c,d] = spine[i];
  const xy = a.map((x,j) => v**3*x+3*v*v*u*b[j]+3*v*u*u*c[j]+u**3*d[j]);
  const [dx,dy] = a.map((x,j) => v*v*(b[j]-x)+2*v*u*(c[j]-b[j])+u*u*(d[j]-c[j]));
  const length = hypot(dx,dy);
  return [...xy,-dy/length,dx/length];
}

export const homeAngle = .68;
export const homeTilt = .43;
export const extent = 1.34;

export function rotation(angle, tilt) {
  const c = cos(angle), s = sin(angle), h = cos(tilt), v = sin(tilt);
  return [c,v*s,-h*s, 0,h,v, s,-v*c,h*c];
}

export function project(m,x,y,z) {
  return [m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z];
}

// Bake diffuse light and cavity shading into each vertex. The glint moves
// with the view normal and is evaluated again when the visitor turns the work.
function enamel(x,y,z,light) {
  const key = max(0, -.44*x+.74*y+.5*z);
  const bounce = max(0, .88*x-.44*y+.16*z);
  const tone = min(1,(.27+.76*key+.29*bounce)*light);
  return [.014+.128*tone**2, .028+.245*tone**1.7, .20+.8*min(1,tone*1.31)];
}

export function glint(x,y,z) {
  return .60*pow(max(0, -.32*x+.48*y+.817*z),24)
    + .29*pow(max(0, .68*x+.7*y+.218*z),18);
}

export function sculpture() {
  const vertices = [], indices = [];
  const leaves = 48, steps = 90;
  const path = Array.from({length: steps+1}, (_,i) => section(i*3/steps));
  const view = rotation(homeAngle,homeTilt);
  function quad(a,b,c,d) { indices.push(a,b,c,a,c,d); }

  for (let leaf=0; leaf<leaves; leaf++) {
    const depth = leaf/(leaves-1)-.5;
    const angle = depth*.47-.07, c = cos(angle), s = sin(angle);
    const external = leaf === leaves-1 || leaf === 0;
    function vertex(i,width,dz,nw,nz,light,cap=0) {
      const [x,y,ux,uy] = path[i];
      const px = x+width*ux+.18*y, py = y+width*uy;
      const nx = nw*ux+cap*uy, ny = nw*uy-cap*ux;
      const normal = [nx*c-ny*s, nx*s+ny*c, nz];
      const shade = enamel(...project(view,...normal), light*(.94+.11*py+.1*depth));
      vertices.push(px*c-py*s,px*s+py*c,depth*1.34+dz,...normal,...shade);
    }
    // Two broad surfaces, chamfers, and a narrow edge. Duplicate normals
    // on the faces keep the machined edges crisp.
    const rim = external ? 1 : .43;
    const ring = [
      [-.147,.011,0,1,rim],[.147,.011,0,1,rim],
      [.154,.006,.8,.6,1.22],[.154,-.006,1,0,.89],
      [.147,-.011,.8,-.6,.64],[.147,-.011,0,-1,rim],
      [-.147,-.011,0,-1,rim],[-.147,-.011,-.8,-.6,.64],
      [-.154,-.006,-1,0,.89],[-.154,.006,-.8,.6,1.22],
    ];
    for (let i=0;i<=steps;i++) {
      const base = vertices.length/9;
      for (const p of ring) vertex(i,...p);
      if (!i) continue;
      const n = ring.length;
      for (let j=0;j<n;j++) {
        const a=base+j, b=base+(j+1)%n;
        quad(a-n,b-n,b,a);
      }
    }
    for (const i of [0,steps]) {
      const base = vertices.length/9;
      for (const [w,d] of ring) vertex(i,w,d,0,0,.95,i ? 1 : -1);
      for (let j=1;j<ring.length-1;j++) indices.push(base,base+j,base+j+1);
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}
