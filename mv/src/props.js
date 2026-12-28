// props.js — scene furniture
import { W, H, C, TAU, inkShape, blobPath, rrect, heartPath, starPath, sparkPath, txt, measure, mulberry, clamp, capsule } from './core.js';

export function umbrella(ctx, x, y, s, rot = 0, color = '#F0616D') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  // pole
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .035; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, s * .6); ctx.stroke();
  ctx.beginPath(); ctx.arc(-s * .09, s * .6, s * .09, 0, Math.PI); ctx.stroke();
  // canopy
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-s * .55, s * .02);
    for (let i = 0; i <= 4; i++) {
      const x0 = -s * .55 + i * s * .275;
      ctx.quadraticCurveTo(x0 + s * .1375, s * .14, x0 + s * .275, s * .02);
    }
    ctx.quadraticCurveTo(s * .5, -s * .3, 0, -s * .32);
    ctx.quadraticCurveTo(-s * .5, -s * .3, -s * .55, s * .02);
    ctx.closePath();
  }, color, { lw: s * .03, shadow: { y: s * .02, blur: s * .02 } });
  // ribs
  ctx.strokeStyle = 'rgba(58,38,48,.45)'; ctx.lineWidth = s * .015;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(0, -s * .27); ctx.quadraticCurveTo(i * s * .16, -s * .1, i * s * .275, s * .02); ctx.stroke();
  }
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, -s * .32, s * .035, 0, TAU); ctx.fill();
  ctx.restore();
}

export function train(ctx, x, y, s, t = 0, rot = 0, { door = false } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 600, s / 600);
  // second coach behind
  inkShape(ctx, () => rrect(ctx, 560, -180, 520, 300, 26), '#E9D6BA', { lw: 8 });
  for (let i = 0; i < 2; i++) inkShape(ctx, () => rrect(ctx, 610 + i * 220, -130, 160, 110, 12), '#40365A', { lw: 6 });
  // main body
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-540, 120); ctx.quadraticCurveTo(-610, 100, -620, 20); ctx.quadraticCurveTo(-610, -140, -470, -190); ctx.lineTo(540, -190); ctx.quadraticCurveTo(600, -185, 600, -110); ctx.lineTo(600, 120); ctx.closePath(); }, '#FFF1DA', { lw: 9, shadow: { y: 18, blur: 22 } });
  // roof
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-560, -188); ctx.quadraticCurveTo(-580, -250, -470, -256); ctx.lineTo(520, -256); ctx.quadraticCurveTo(590, -250, 590, -186); ctx.closePath(); }, '#E05F6B', { lw: 8 });
  // stripe
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-600, 60); ctx.lineTo(600, 60); ctx.lineTo(600, 96); ctx.lineTo(-600, 88); ctx.closePath(); }, '#F2727C', { lw: 6 });
  // destination sign
  ctx.save(); ctx.translate(-30, -215);
  inkShape(ctx, () => rrect(ctx, -150, -26, 300, 52, 8), '#3A2A44', { lw: 5 });
  txt(ctx, '回 信 号', 0, 0, { size: 34, font: 'QingKe', fill: '#FFE08A', ls: 2 });
  ctx.restore();
  // windows
  for (let i = 0; i < 3; i++) {
    const wx = -470 + i * 300;
    inkShape(ctx, () => rrect(ctx, wx, -150, 230, 160, 14), '#463A66', { lw: 7 });
    ctx.save(); ctx.globalAlpha = .75;
    const wg = ctx.createLinearGradient(wx, -150, wx, 10);
    wg.addColorStop(0, '#FFE0A8'); wg.addColorStop(1, '#FFB27A');
    ctx.fillStyle = wg; ctx.fillRect(wx + 8, -142, 214, 144);
    // silhouettes inside
    ctx.fillStyle = 'rgba(70,50,70,.55)';
    ctx.beginPath(); ctx.arc(wx + 60, -60, 22, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(wx + 60, 10, 34, 30, 0, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(wx + 150, -70, 18, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(wx + 150, 0, 28, 26, 0, Math.PI, 0); ctx.fill();
    ctx.restore();
    // highlight
    ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(wx + 20, -130); ctx.lineTo(wx + 120, -130); ctx.stroke(); ctx.restore();
  }
  // headlight + cowcatcher
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(-585, 6, 40, 0, TAU); }, '#FFE08A', { lw: 7 });
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const lg = ctx.createRadialGradient(-585, 6, 10, -585, 6, 320);
  lg.addColorStop(0, 'rgba(255,230,160,.55)'); lg.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(-585, 6, 320, 0, TAU); ctx.fill(); ctx.restore();
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-620, 120); ctx.lineTo(-650, 160); ctx.lineTo(-540, 160); ctx.lineTo(-540, 120); ctx.closePath(); }, '#C9505E', { lw: 6 });
  // wheels
  for (const wx of [-430, -190, 300, 480]) {
    inkShape(ctx, () => { ctx.beginPath(); ctx.arc(wx, 140, 46, 0, TAU); }, '#2E2338', { lw: 6 });
    ctx.fillStyle = '#9A8494'; ctx.beginPath(); ctx.arc(wx, 140, 16, 0, TAU); ctx.fill();
  }
  // smoke
  for (let i = 0; i < 5; i++) {
    const ph = (t * .5 + i / 5) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .4;
    ctx.fillStyle = '#FFF6E7';
    ctx.beginPath(); ctx.arc(-430 - ph * 210 + Math.sin(t + i) * 14, -280 - ph * 190, 26 + ph * 50, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function paperBoat(ctx, x, y, s, rot = 0, bob = 0) {
  ctx.save(); ctx.translate(x, y + bob); ctx.rotate(rot);
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.lineTo(s * .5, 0); ctx.lineTo(s * .32, s * .26); ctx.lineTo(-s * .32, s * .26); ctx.closePath(); }, '#FFF6E7', { lw: s * .05, shadow: { y: s * .03, blur: s * .03 } });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.lineTo(0, -s * .34); ctx.lineTo(s * .5, 0); ctx.closePath(); }, '#F3E2C8', { lw: s * .05 });
  ctx.strokeStyle = 'rgba(58,38,48,.35)'; ctx.lineWidth = s * .02;
  ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.lineTo(s * .5, 0); ctx.stroke();
  ctx.restore();
}

export function lantern(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y);
  const gl = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 1.6);
  gl.addColorStop(0, 'rgba(255,220,150,.55)'); gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, s * 1.6, 0, TAU); ctx.fill();
  inkShape(ctx, () => rrect(ctx, -s * .34, -s * .42, s * .68, s * .84, s * .12), '#FFD98F', { lw: s * .05 });
  inkShape(ctx, () => rrect(ctx, -s * .18, -s * .26, s * .36, s * .52, s * .08), '#FFF3D0', { lw: s * .03 });
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .03;
  ctx.beginPath(); ctx.arc(0, -s * .5, s * .16, Math.PI, 0); ctx.stroke();
  ctx.restore();
}

export function puzzle(ctx, x, y, s, rot, color, seed = 1, { up = true, text = '' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const path = () => {
    ctx.beginPath();
    ctx.rect(-s / 2, -s / 2, s, s);
  };
  inkShape(ctx, () => {
    ctx.beginPath();
    const k = s * .16;
    ctx.moveTo(-s / 2, -s / 2);
    ctx.lineTo(-k, -s / 2);
    ctx.bezierCurveTo(-k * 1.6, -s / 2 + k * (up ? 1.1 : -1.1), k * 1.6, -s / 2 + k * (up ? 1.1 : -1.1), k, -s / 2);
    ctx.lineTo(s / 2, -s / 2); ctx.lineTo(s / 2, s / 2); ctx.lineTo(-s / 2, s / 2); ctx.closePath();
  }, color, { lw: s * .035, shadow: { y: s * .03, blur: s * .04 } });
  // inner tab (right)
  inkShape(ctx, () => {
    ctx.beginPath();
    ctx.arc(s / 2, s * .1, s * .16, -Math.PI / 2, Math.PI / 2);
  }, color, { lw: s * .03 });
  ctx.save(); ctx.globalAlpha = .18; ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(-s * .2, -s * .22, s * .22, s * .1, -.5, 0, TAU); ctx.fill(); ctx.restore();
  if (text) txt(ctx, text, 0, 0, { size: s * .3, font: 'QingKe', fill: 'rgba(255,255,255,.75)' });
  ctx.restore();
}

export function bigHeart(ctx, x, y, s, t = 0, { color = '#F0616D', shine = true } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1 + Math.sin(t * 2.6) * .03, 1 + Math.sin(t * 2.6) * .03);
  inkShape(ctx, () => heartPath(ctx, 0, 0, s), color, { lw: s * .035, shadow: { color: 'rgba(240,97,109,.35)', blur: s * .18, y: s * .05 } });
  ctx.save(); ctx.beginPath(); heartPath(ctx, 0, 0, s); ctx.clip();
  const g = ctx.createLinearGradient(-s * .5, -s, s * .5, s);
  g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(-s, -s, s * 2, s * 2);
  ctx.restore();
  if (shine) {
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath(); ctx.ellipse(-s * .3, -s * .35, s * .12, s * .07, -.6, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-s * .12, -s * .12, s * .03, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

export function scaleProp(ctx, x, y, s, tilt, leftWeight = 1, rightWeight = 1) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .02; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, s * .5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s * .12, s * .5); ctx.lineTo(s * .12, s * .5); ctx.stroke();
  ctx.save(); ctx.rotate(tilt);
  ctx.beginPath(); ctx.moveTo(-s * .42, 0); ctx.lineTo(s * .42, 0); ctx.stroke();
  // pans
  for (const d of [-1, 1]) {
    ctx.save(); ctx.translate(d * s * .42, 0);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, s * .12); ctx.stroke();
    inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, s * .14, s * .13, s * .035, 0, 0, TAU); }, '#E8CFA8', { lw: s * .015 });
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

export function cloudStorm(ctx, x, y, s, t = 0, color = '#5A4A6E') {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    ctx.moveTo(-s * .8 + i * s * .28, 0);
    ctx.arc(-s * .8 + i * s * .28, -s * .16, s * (.28 + (i % 2) * .08), Math.PI, 0);
  }
  ctx.rect(-s * .8, -s * .12, s * 1.6, s * .3);
  ctx.fillStyle = color; ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .03; ctx.stroke();
  // rain of question marks
  for (let i = 0; i < 7; i++) {
    const yy = ((t * 90 + i * 60) % (s * 1.6));
    const xx = -s * .6 + (i * 137 % (s * 1.2));
    ctx.save(); ctx.globalAlpha = clamp(1 - yy / (s * 1.5));
    txt(ctx, '?', xx, yy + s * .2, { size: s * .34, font: 'QingKe', fill: '#FFF6E7', stroke: C.ink, lw: s * .03, rot: Math.sin(i) * .3 });
    ctx.restore();
  }
  ctx.restore();
}

export function mangaBurst(ctx, x, y, s, color = '#FFD98F') {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath();
  const n = 22;
  for (let i = 0; i < n * 2; i++) {
    const a = i / (n * 2) * TAU;
    const r = i % 2 ? s * .55 : s * (1 + (i % 3) * .12);
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .02; ctx.stroke();
  ctx.restore();
}

export function stickyNote(ctx, text, x, y, s, rot = 0, color = '#FFE08A') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  inkShape(ctx, () => rrect(ctx, -s * .5, -s * .5, s, s, s * .03), color, { lw: s * .02, shadow: { y: s * .04, blur: s * .05 } });
  txt(ctx, text, 0, 0, { size: s * .3, font: 'Kuaile', fill: C.ink, ls: 2 });
  ctx.restore();
}

export function stickerLabel(ctx, text, x, y, rot = 0, { size = 54, bg = '#FFF3DC', fg = C.ink, border = C.ink, shadow = true } = {}) {
  const w = measure(ctx, text, size, 'Kuaile', 2) + size * .9;
  const h = size * 1.42;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (shadow) { ctx.save(); ctx.globalAlpha = .25; ctx.fillStyle = '#3A2630'; rrect(ctx, -w / 2 + 6, -h / 2 + 10, w, h, h * .28); ctx.fill(); ctx.restore(); }
  ctx.save();
  rrect(ctx, -w / 2, -h / 2, w, h, h * .28);
  ctx.fillStyle = bg; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = border; ctx.stroke();
  ctx.restore();
  txt(ctx, text, 0, 2, { size, font: 'Kuaile', fill: fg, stroke: null });
  ctx.restore();
}

export function speechBubble(ctx, x, y, w, h, tail = [0, 1], rot = 0) {
  ctx.beginPath();
  rrect(ctx, -w / 2, -h / 2, w, h, h * .38);
  const tx = tail[0] * w * .22, ty = h / 2;
  ctx.moveTo(tx - 26, ty - 4);
  ctx.quadraticCurveTo(tx + 10, ty + h * .38, tx + 34, ty - 6);
  ctx.closePath();
}

export function tornPaper(ctx, x, y, w, h, rot = 0, color = '#FFF8E9') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(-w / 2, -h / 2);
  const r = mulberry(77);
  for (let i = 0; i <= 10; i++) ctx.lineTo(-w / 2 + i * w / 10, -h / 2 + (r() - .5) * 10);
  for (let i = 0; i <= 6; i++) ctx.lineTo(w / 2 + (r() - .5) * 10, -h / 2 + i * h / 6);
  for (let i = 10; i >= 0; i--) ctx.lineTo(-w / 2 + i * w / 10, h / 2 + (r() - .5) * 10);
  for (let i = 6; i >= 0; i--) ctx.lineTo(-w / 2 + (r() - .5) * 10, -h / 2 + i * h / 6);
  ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.strokeStyle = 'rgba(58,38,48,.2)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

export function tape(ctx, x, y, w, rot = 0, color = 'rgba(255,217,143,.85)') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color; ctx.fillRect(-w / 2, -14, w, 28);
  ctx.globalAlpha = .35; ctx.strokeStyle = '#8C6A3A'; ctx.lineWidth = 1;
  for (let i = -w / 2; i < w / 2; i += 10) { ctx.beginPath(); ctx.moveTo(i, -14); ctx.lineTo(i, 14); ctx.stroke(); }
  ctx.restore();
}

export function sparkBurst(ctx, x, y, r, n = 10, t = 0, color = '#FFE08A') {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + .2, rr = r * (.5 + .5 * Math.sin(t * 6 + i));
    sparkPath(ctx, Math.cos(a) * rr, Math.sin(a) * rr, r * .22, a);
    ctx.fillStyle = color; ctx.fill();
  }
  ctx.restore();
}

export function noteCard(ctx, text, x, y, rot = 0, { size = 40, color = '#FFE08A', maxW = 300, pin = true, font = 'Kuaile' } = {}) {
  ctx.save(); ctx.font = `${size}px ${font}`;
  const chars = [...text];
  const lines = []; let cur = '';
  for (const ch of chars) {
    if (ctx.measureText(cur + ch).width > maxW - size * 1.2) { if (cur) lines.push(cur); cur = ch; }
    else cur += ch;
  }
  if (cur) lines.push(cur);
  const lw = Math.max(...lines.map(l => ctx.measureText(l).width));
  const w = Math.max(lw + size * 1.2, size * 2.4);
  const h = lines.length * size * 1.35 + size * .95;
  ctx.translate(x, y); ctx.rotate(rot);
  if (pin) {
    ctx.save(); ctx.globalAlpha *= .3; ctx.fillStyle = '#3A2630';
    ctx.beginPath(); ctx.ellipse(4, h * .12, w * .46, h * .44, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  rrect(ctx, -w / 2, -h / 2, w, h, 6);
  ctx.fillStyle = color; ctx.fill();
  ctx.strokeStyle = 'rgba(58,38,48,.18)'; ctx.lineWidth = 2.5; ctx.stroke();
  // pin dot
  ctx.fillStyle = 'rgba(200,60,70,.9)'; ctx.beginPath(); ctx.arc(0, -h / 2 + 12, 7, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A2630'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + size * .95 + i * size * 1.35 + (h - lines.length * size * 1.35) * .1));
  ctx.restore();
  return { w, h, lines };
}
