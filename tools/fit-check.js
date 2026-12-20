// Checks the internal architecture in model.html: every part inside its half, no two parts in the
// same space, and prints the stack of parts through a few points.
// Usage: node tools/fit-check.js
const fs = require('fs');
const path = require('path');
const file = process.argv[2] || path.join(__dirname, '..', 'model.html');
const src = fs.readFileSync(file, 'utf8');
const m = src.match(/\/\/ PARTS:BEGIN([\s\S]*?)\/\/ PARTS:END/);
if (!m) { console.error('No PARTS block found in ' + file); process.exit(2); }
const wm = src.match(/var W = ([\d.]+), L = W \* 6 \/ 5, T = ([\d.]+)/);
if (!wm) { console.error('Could not read W and T from ' + file); process.exit(2); }
const W = parseFloat(wm[1]), L = W * 6 / 5, T = parseFloat(wm[2]);
const PARTS = new Function('W', 'L', m[1] + '\nreturn PARTS;')(W, L);
const Wm = W * 10, Lm = L * 10, Tm = T * 10, WALL = 1.2, EPS = 1e-6;
let errors = 0;
const fail = (msg) => { errors++; console.log('  FAIL  ' + msg); };
const f = (n) => (Math.round(n * 100) / 100).toString();
console.log(`Body: each half ${f(Lm)} x ${f(Wm)} x ${f(Tm)} mm, ${PARTS.length} boxes`);

for (const p of PARTS) {
  if (!(p.x0 < p.x1 && p.y0 < p.y1 && p.d0 < p.d1)) fail(`${p.id}: a size is zero or negative`);
  if (p.x0 < -Wm / 2 - EPS || p.x1 > Wm / 2 + EPS || p.y0 < -EPS || p.y1 > Lm + EPS || p.d0 < -EPS || p.d1 > Tm + EPS) fail(`${p.id}: outside the half`);
  if (p.shell || p.through) continue;
  const slack = p.pocket ? 0.2 : 0;   // a pocket may be milled up to 0.2 mm into a wall
  if (p.x0 < -Wm / 2 + WALL - slack - EPS || p.x1 > Wm / 2 - WALL + slack + EPS || p.y0 < WALL - slack - EPS || p.y1 > Lm - WALL + slack + EPS)
    fail(`${p.id}: inside a ${WALL} mm outer wall`);
}
const gaps = [];
for (let i = 0; i < PARTS.length; i++) for (let j = i + 1; j < PARTS.length; j++) {
  const a = PARTS[i], b = PARTS[j];
  if (a.half !== b.half) continue;
  const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0), od = Math.min(a.d1, b.d1) - Math.max(a.d0, b.d0);
  const allowed = (a.allow || []).includes(b.id) || (b.allow || []).includes(a.id);
  if (ox > EPS && oy > EPS && od > EPS) {
    if (!allowed) fail(`${a.id} and ${b.id} overlap by ${f(ox)} x ${f(oy)} x ${f(od)} mm`);
  } else if (!a.layer && !b.layer && a.name !== b.name) {
    // closest approach of two solid parts that are side by side in at least two directions
    const g = Math.max(-ox, -oy, -od);
    const others = [ox, oy, od].filter((v) => v > EPS).length;
    if (others === 2 && g < 0.5) gaps.push([g, a, b]);
  }
}
gaps.sort((p, q) => p[0] - q[0]);
console.log('\nTightest gaps between solid parts (under 0.5 mm):');
for (const [g, a, b] of gaps) console.log(`  ${f(g).padStart(5)} mm  ${a.half.padEnd(6)} ${a.name}  |  ${b.name}`);

function stack(half, x, y, label) {
  const hit = PARTS.filter((p) => p.half === half && x >= p.x0 && x <= p.x1 && y >= p.y0 && y <= p.y1).sort((a, b) => a.d0 - b.d0);
  console.log(`\nStack through the ${half === 'top' ? 'screen' : 'keyboard'} half at ${label} (x ${f(x)}, ${f(y)} mm from the hinge):`);
  let d = 0;
  for (const p of hit) {
    if (p.d0 - d > 0.005) console.log(`  ${f(d).padStart(5)} to ${f(p.d0).padEnd(5)} ${f(p.d0 - d).padStart(5)} mm  (free)`);
    console.log(`  ${f(p.d0).padStart(5)} to ${f(p.d1).padEnd(5)} ${f(p.d1 - p.d0).padStart(5)} mm  ${p.name}`);
    d = Math.max(d, p.d1);
  }
  if (Tm - d > 0.005) console.log(`  ${f(d).padStart(5)} to ${f(Tm).padEnd(5)} ${f(Tm - d).padStart(5)} mm  (free)`);
}
stack('top', 9, 21, 'the main chip');
stack('top', 0, Lm - 23, 'the haptic motor, under the cover screen');
stack('top', 0, Lm - 12, 'the rear camera');
stack('top', 0, Lm - 3.86, 'the front camera');
stack('bottom', 0, Lm / 2, 'the middle of the battery');
stack('bottom', 0, Lm - 5, 'the USB-C port');

// Battery: the pack is the cell plus its protection board; capacity at 691 Wh/L of the whole pack.
const cell = PARTS.find((p) => p.id === 'cell'), pcm = PARTS.find((p) => p.id === 'pcm');
if (cell && pcm) {
  const len = pcm.y1 - cell.y0, wid = cell.x1 - cell.x0, thk = cell.d1 - cell.d0;
  const wh = len * wid * thk / 1000 * 0.691;
  console.log(`\nBattery pack: ${f(wid)} x ${f(len)} x ${f(thk)} mm, about ${Math.round(wh * 10) / 10} Wh, ${Math.round(wh / 3.85 * 20) * 50} mAh at 691 Wh/L and 3.85 V`);
}
console.log(errors ? `\n${errors} problem(s) found.` : '\nAll parts fit: nothing overlaps and nothing leaves its half.');
process.exit(errors ? 1 : 0);
