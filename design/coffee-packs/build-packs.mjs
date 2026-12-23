// White CENLARO coffee bag: recolours the photographed bag (bag.png) to matte white and prints every
// label from ./labels/{ru,en,vi} straight onto it, following its light and folds.
// Output: public/images/coffee-packs/{ru,en,vi}, 1200x1200 WebP.
// White bag model by Codex (relief and tone curves are tuned to this exact photo).
//
// Run from the project root:
//   node design/coffee-packs/build-packs.mjs                          all 36 packs
//   node design/coffee-packs/build-packs.mjs <label.webp> <out.png>   one test image
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const DIR = 'design/coffee-packs';
const OUT = 'public/images/coffee-packs';
const N = 1780, K = N / 1200; // working square of the photo, scale to the 1200 px output
const frame = sharp(`${DIR}/bag.png`).extract({ left: 90, top: 118, width: N, height: N }).removeAlpha();

/** Homography mapping photo points (quad) to artwork points (rectangle). */
function homography(from, to) {
  const m = [];
  from.forEach(([x, y], i) => {
    const [u, v] = to[i];
    m.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  });
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r;
    [m[c], m[p]] = [m[p], m[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const k = m[r][c] / m[c][c];
      for (let j = c; j < 9; j++) m[r][j] -= k * m[c][j];
    }
  }
  return m.map((row, i) => row[8] / row[i]);
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = smooth(0, 1, x - xi), fy = smooth(0, 1, y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}

const lit = (d, i) => 0.32 * d[i] + 0.55 * d[i + 1] + 0.13 * d[i + 2];
const bump = (a) => Math.exp(-a * a);
const mix = (a, b, t) => a + (b - a) * t;
/** Bilinear sample of the 1100x1320 label artwork. */
function sample(img, x, y, c) {
  const X = Math.floor(x), Y = Math.floor(y), i = (Y * 1100 + X) * 3 + c;
  return mix(mix(img[i], img[i + 3], x - X), mix(img[i + 3300], img[i + 3303], x - X), y - Y);
}

// Outline of the bag and of its side gusset, in 1200 px output coordinates
const bagPath='M337 136 Q335 125 337 110 Q339 89 355 88.6 C520 89 714 87.4 882 82.6 Q887 82 890 90 Q896 99 893.8 119 L892.5 131 L893.7 137 L893.3 159 C900 223 915 307 923 378 Q929 418 928.6 472 L929 575 L930 763 L930.5 899 Q931.4 1014 934.5 1076 Q935 1086 929 1089 C908 1096 885 1128 866 1140 Q861 1144 853 1143 L310 1131 Q295 1132 297 1123 L298.8 1109 Q297 1011 298 911 L297.6 699 Q296.5 495 302 384 C302 359 313 304 319 270 C324 240 335 182 336.4 151 L336 142Z';
const sidePath='M888 92 C891 186 875 240 867 299 Q862 328 863.8 411 C865 683 853.5 941 858 1126 Q858 1149 871 1138 L976 1119 L976 100 L895 85Z';

const mask = (p, sigma) =>
  sharp(Buffer.from(`<svg width="1780" height="1780" viewBox="0 0 1200 1200"><path d="${p}" fill="white"/></svg>`))
    .blur(sigma * K).extractChannel('alpha').raw().toBuffer();

const H=homography([[299,370],[867,373],[854,1069],[303,1056]],[[0,0],[1,0],[1,1],[0,1]]);
function print(x,y){
 let h=H[6]*x+H[7]*y+1,u=(H[0]*x+H[1]*y+H[2])/h,v=(H[3]*x+H[4]*y+H[5])/h;
 const z=(u-.5)*2,bow=1-z*z;
 u-=.013*bow*z+.002*Math.sin(8*v)+.002*Math.sin(3*u+6*v);
 v+=.012*bow*(1-2*v)+.0015*Math.sin(8*u+3*v);
 return [u*1100-.5,v*1320-.5];
}
function ramp(table,v){
 let i=2;
 for(;i<table.length && v>table[i];i+=2);
 if(i===table.length)return table[i-1];
 return mix(table[i-1],table[i+1],clamp((v-table[i-2])/(table[i]-table[i-2])))
}
const face=[0,13,4,57,9,119,15,174,20,195,26,205,35,215,45,223,60,231,79,239,110,246,155,249,222,254];
const gusset=[0,13,5,52,10,84,15,110,20,126,27,143,35,158,45,171,60,183,80,199,135,216,245,233];
const valve=[0,6,5,17,12,48,20,99,30,149,42,182,55,201,70,216,100,227,180,243];
const seal=[0,50,10,120,20,163,30,191,45,211,65,224,86,234,130,242,220,250];

// --- White bag: computed once --------------------------------------------------------------
const [d, bg, sd, soft] = await Promise.all([
  frame.clone().raw().toBuffer(),
  mask(bagPath, 0.56),
  mask(sidePath, 0.76),
  frame.clone().blur(1.1).raw().toBuffer(),
]);
const blank = new Float32Array(N * N * 3); // white bag without print
const printed = []; // [pixel, coverage, label x, label y, grain] for every printed pixel
const base = Buffer.from(d);
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
   const p = j * N + i, m = bg[p] / 255; if (!m) continue;
   const x=(i+.5)/K,y=(j+.5)/K,c=p*3;
   const v=lit(d,c),b=lit(soft,c),g=sd[p]/255;
   const a=(x-300)/565,t=(y-90)/1040;
   let E=Math.hypot(x-594+.14*(y-309),(y-309)*1.075);
   let f=1-smooth(42,48,E),rib=1-smooth(146,156,y+.014*(x-380));
   const light=mix(b,v,.42+.49*rib+.54*f);
   let L=ramp(face,light)+(v-b)*.23;
   L=mix(L,ramp(seal,light),rib);
   L+=6-17*a-4*t;
   L=mix(L,ramp(gusset,light)+(v-b)*.37,g);
   L=mix(L,ramp(valve,light)+3-8*(x-552)/90,f);
   const edge=Math.max((336-.006*(y-420))-x,x-(825-.007*(y-422)),400-y,y-(1037+.014*(x-335)));
   const grain=(hash(i,j)+hash(i+31,j-87)+hash(i+121,j+45)-1.5);
   let u=clamp(a),z=u*2-1;
   let Q=241-17*u-8*t-15*Math.pow(z,4)-9*Math.pow(t,4);
   Q+=3.4*Math.sin(7*u+3*t)+3*Math.cos(4*u-7*t)+3.5*(noise(x/118,y/140)-.5);
   Q+=2.5*grain+2.2*(noise(x*.53,y*.53)-.5);
   Q+=9*bump((x-635+1.5*(y-365))/58)*bump((y-365)/112)
     -8*bump((x-755+1.33*(y-378))/47)*bump((y-378)/106)
     +11*bump((x-815+1.04*(y-380))/29)*bump((y-380)/94)
     +9*bump((x-356-1.4*(y-350))/43)*bump((y-350)/83)
     +13*bump((x-382+1.05*(y-1060))/28)*bump((y-1060)/92)
     -9*bump((x-407+1.05*(y-1060))/33)*bump((y-1060)/90)
     +10*bump((x-786-1.15*(y-1065))/27)*bump((y-1065)/88);
   let w=1-smooth(6,Math.min(42,25+19*bump((x-580)/178)),edge);
   const foot=smooth(960,1080,y)*(1-g)*smooth(310,340,x)*smooth(854,823,x);
   L=mix(L,Q,w);
   L+=(-14*smooth(937,1090,y)*w+5*bump((y-1086)/37)*foot)
       +2.2*bump((x-364)/40)*bump((y-630)/140)-2*bump((x-402+.15*(y-620))/44)*bump((y-608)/135);
   L+=4*bump((x-770+.6*(y-869))/37)*bump((y-869)/94)-3*bump((x-804+.6*(y-867))/29)*bump((y-867)/88);
   let warm=(1-.55*a)*(1-.39*t)+.8*bump((x-302)/46)+.37*bump((y-1114)/56);
   let spec=smooth(124,249,v)*(1-w)*clamp((480-x)/93);
   let rgb=[L+10*warm+5*g,L+1*warm,L-14*warm+-g*2.8];
   const [ax,ay]=print(x,y);
   const pictured=ax>1&&ay>1&&ax<1098&&ay<1318;
   for (let ch = 0; ch < 3; ch++) {
     let col = clamp(rgb[ch], 0, 255);
     if (spec) col = mix(col, [255, 249, 206][ch], spec * 0.88);
     blank[c + ch] = col;
     base[c + ch] = Math.round(mix(d[c + ch], clamp(col, 0, 255), m));
   }
   if (pictured) printed.push(p, m, ax, ay, grain);
}

// --- Print one label -----------------------------------------------------------------------
async function build(src, dest) {
  const ink = await sharp(src).resize(1100, 1320).removeAlpha().blur(0.68).raw().toBuffer();
  const out = Buffer.from(base);
  for (let n = 0; n < printed.length; n += 5) {
    const c = printed[n] * 3, m = printed[n + 1], ax = printed[n + 2], ay = printed[n + 3], grain = printed[n + 4];
    for (let ch = 0; ch < 3; ch++) {
      const pix = sample(ink, ax, ay, ch) / 255;
      const col = blank[c + ch] * (0.074 + 0.926 * pix) + grain * 1.6 * (1 - pix);
      out[c + ch] = Math.round(mix(d[c + ch], clamp(col, 0, 255), m));
    }
  }
  const img = sharp(out, { raw: { width: N, height: N, channels: 3 } })
    .resize(1200, 1200, { kernel: 'lanczos3' })
    .sharpen({ sigma: 0.5 });
  await (dest.endsWith('.png') ? img.png() : img.webp({ quality: 86 })).toFile(dest);
}

const [testLabel, testOut] = process.argv.slice(2);
if (testLabel && testOut) {
  await build(testLabel, testOut);
} else {
  let count = 0;
  for (const lang of ['ru', 'en', 'vi']) {
    await mkdir(path.join(OUT, lang), { recursive: true });
    for (const file of await readdir(path.join(DIR, 'labels', lang))) {
      await build(path.join(DIR, 'labels', lang, file), path.join(OUT, lang, file));
      count++;
    }
  }
  console.log(`${count} packs written to ${OUT}`);
}
