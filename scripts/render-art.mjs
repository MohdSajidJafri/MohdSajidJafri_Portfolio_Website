// Asset generator. Rasterize the model in software with a depth buffer so
// the cover is available immediately, including on devices without WebGL.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { extent, homeAngle, homeTilt, glint, rotation, project, sculpture } from "../lib/fold.mjs";

const size = 2880;
const pixels = Buffer.alloc(size*size*4);
const depth = new Float32Array(size*size).fill(-Infinity);
const { vertices, indices } = sculpture();
const model = rotation(homeAngle,homeTilt);
const points = [];
for (let i=0; i<vertices.length; i+=9) {
  const [x,y,z] = project(model,...vertices.subarray(i,i+3));
  const spec = glint(...project(model,...vertices.subarray(i+3,i+6)));
  points.push([(1+x/extent)*size/2,(1-y/extent)*size/2,z,
    vertices[i+6]+spec*.75,vertices[i+7]+spec*.95,vertices[i+8]+spec]);
}
for (let i=0;i<indices.length;i+=3) {
  const a=points[indices[i]], b=points[indices[i+1]], c=points[indices[i+2]];
  const bx=b[0]-a[0], by=b[1]-a[1], cx=c[0]-a[0], cy=c[1]-a[1];
  const det=bx*cy-by*cx;
  if (Math.abs(det)<1e-8) continue;
  const x0=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])));
  const x1=Math.min(size-1,Math.ceil(Math.max(a[0],b[0],c[0])));
  const y0=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])));
  const y1=Math.min(size-1,Math.ceil(Math.max(a[1],b[1],c[1])));
  for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++) {
    const dx=x+.5-a[0], dy=y+.5-a[1];
    const v=(dx*cy-dy*cx)/det, w=(dy*bx-dx*by)/det, u=1-v-w;
    if (v<0 || w<0 || u<0) continue;
    const p=y*size+x, z=a[2]*u+b[2]*v+c[2]*w;
    if (depth[p]>=z) continue;
    depth[p]=z;
    for (let k=0;k<3;k++) {
      const color=a[3+k]*u+b[3+k]*v+c[3+k]*w;
      pixels[p*4+k]=Math.round(255*Math.min(1,color));
    }
    pixels[p*4+3]=255;
  }
}
await mkdir("public/art",{recursive:true});
const print = sharp(pixels,{raw:{width:size,height:size,channels:4}});
for (const width of [720,1440]) {
  await print.clone().resize(width).webp({quality:94,alphaQuality:95}).toFile(`public/art/fold-${width}.webp`);
}

const lettering = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#f6f6f3"/>
<g fill="#141516" font-family="Arial, sans-serif">
<path fill="#213fff" d="M72 84h82l-8 10H64zm-10 16h82l-8 10H54zm-10 16h82l-8 10H44z"/>
<g font-size="109" font-weight="bold" letter-spacing="-6">
<text x="58" y="307">Mohd Sajid</text><text x="58" y="411">Jafri<tspan fill="#213fff">.</tspan></text>
</g>
<text x="64" y="543" font-size="30">Full-stack developer</text>
</g></svg>`);
const inset = await print.clone().resize(612).png().toBuffer();
await sharp(lettering).composite([{input:inset,left:581,top:9}]).png({palette:true,colours:256}).toFile("public/share.png");
