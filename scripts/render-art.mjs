// Asset creation only. Next.js consumes the committed WebPs directly.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { parts, render } from "./aperture.mjs";

const directory = "public/art";
await mkdir(directory, {recursive:true});
const offsets = [.181,.097,0,-.097,-.181];
const side = 1280;
const layers = [];
for (const [name, draw] of Object.entries(parts)) {
  const {data,raw} = render(draw);
  const plate = sharp(data,{raw});
  for (const width of [432,720,1120,1440]) {
    await plate.clone().resize(width).webp({quality:91, alphaQuality:96, smartSubsample:true, effort:5})
      .toFile(`${directory}/${name}-${width}.webp`);
  }
  layers.push({
    input:await plate.resize(side).png().toBuffer(),
    left:side/2, top:Math.round(side*(.625+offsets[layers.length]))
  });
}

// One assembled print for the share image and the generic project plate.
const blank = {r:0,g:0,b:0,alpha:0};
const sheet = await sharp({create:{width:side*2,height:side*2,channels:4,background:blank}})
  .composite(layers).png().toBuffer();
const assembled = await sharp(sheet).rotate(32,{background:blank}).png().toBuffer();
const print = sharp(assembled).trim({threshold:2});
await print.clone().resize(790,790,{fit:"contain",background:blank}).webp({quality:91})
  .toFile(`${directory}/aperture.webp`);

const lettering = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#f6f6f3"/>
<g fill="#141516" font-family="Arial, sans-serif">
<path fill="#213fff" d="M72 84h82l-8 10H64zm-10 16h82l-8 10H54zm-10 16h82l-8 10H44z"/>
<g font-size="109" font-weight="bold" letter-spacing="-6">
<text x="58" y="307">Mohd Sajid</text><text x="58" y="411">Jafri<tspan fill="#213fff">.</tspan></text>
</g>
<text x="64" y="543" font-size="30">Full-stack developer</text>
</g></svg>`);
const inset = await print.clone().resize(536,536,{fit:"contain",background:blank}).png().toBuffer();
await sharp(lettering).composite([{input:inset,left:622,top:47}]).png({palette:true,colours:256}).toFile("public/share.png");
