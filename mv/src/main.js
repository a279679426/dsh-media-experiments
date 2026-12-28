import { W, H, C, TAU, grain, clamp, mulberry, radialGlow, txt, paperTexture, sparkPath } from './core.js';
import { SCENES } from './scenes.js';
import { drawLyrics } from './lyrics.js';
import { applyTransition } from './transitions.js';

await document.fonts.load("80px Kuaile");
await document.fonts.load("80px QingKe");
await document.fonts.load("80px MaShan");
await document.fonts.load("80px LongCang");
await document.fonts.ready;

const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const A = document.createElement('canvas'); A.width = W; A.height = H;
const B = document.createElement('canvas'); B.width = W; B.height = H;
const aC = A.getContext('2d'), bC = B.getContext('2d');

const DURATION = 37.60;

function drawScene(c, t, scene) {
  c.save();
  c.clearRect(0, 0, W, H);
  const lt = t - scene.t0;
  scene.draw(c, lt, scene.t1 - scene.t0, t);
  c.restore();
}

function findScene(t) {
  let i = 0;
  for (let k = 0; k < SCENES.length; k++) if (t >= SCENES[k].t0) i = k;
  return i;
}

function compose(c, t) {
  const i = findScene(t);
  const sc = SCENES[i];
  const inTr = i > 0 && t < sc.t0 + sc.trd;
  if (inTr) {
    const prev = SCENES[i - 1];
    drawScene(aC, prev.t1 - 0.002, prev);
    drawScene(bC, t, sc);
    const p = clamp((t - sc.t0) / sc.trd);
    applyTransition(sc.tr, c, A, B, p, t, sc.trArg);
  } else {
    drawScene(c, t, sc);
  }
}

// global beat grid (129.2 BPM)
const BEAT0 = 0.07, BEATLEN = 0.4640;
function beatPulse(t) {
  const i = Math.floor((t - BEAT0) / BEATLEN);
  const d = t - (BEAT0 + i * BEATLEN);
  const strong = i % 4 === 0;
  const amp = strong ? .06 : .03;
  return Math.max(0, amp - d * (amp / .18));
}

function overlay(c, t) {
  // light leak top-right (very soft)
  c.save(); c.globalCompositeOperation = 'screen';
  const lg = c.createLinearGradient(W * .55, 0, W, H * .5);
  lg.addColorStop(0, 'rgba(255,210,150,0)'); lg.addColorStop(1, `rgba(255,210,150,${.045 + .02 * Math.sin(t * .8)})`);
  c.fillStyle = lg; c.fillRect(0, 0, W, H);
  c.restore();
  // beat flash
  const bp = beatPulse(t);
  if (bp > 0) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,246,231,${bp})`; c.fillRect(0, 0, W, H); c.restore(); }
  // paper
  paperTexture(c, .05, 'multiply');
  paperTexture(c, .03, 'overlay');
  // grain
  grain(c, .03);
  // lyrics
  drawLyrics(c, t, t > 34.0 ? 0 : 1);
  // vignette
  const vg = c.createRadialGradient(W / 2, H * .48, H * .36, W / 2, H * .48, H * .98);
  vg.addColorStop(0, 'rgba(30,15,25,0)'); vg.addColorStop(1, 'rgba(30,15,25,.24)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);
  // corner marks
  c.save(); c.globalAlpha = .45;
  c.strokeStyle = 'rgba(255,246,231,.55)'; c.lineWidth = 2;
  const m = 34, L = 26;
  for (const [x, y, dx, dy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
    c.beginPath(); c.moveTo(x, y + dy * L); c.lineTo(x, y); c.lineTo(x + dx * L, y); c.stroke();
  }
  c.restore();
  c.save(); c.globalAlpha = .5;
  txt(c, '回 信  ·  A  S H O R T  A N I M A T E D  F I L M', 60, 70, { size: 18, font: 'QingKe', fill: '#FFF6E7', align: 'left', ls: 2 });
  txt(c, '♪  疑 心 病', W - 60, 70, { size: 18, font: 'QingKe', fill: '#FFF6E7', align: 'right', ls: 2 });
  c.restore();
  // intro / outro fades
  if (t < .30) { c.fillStyle = `rgba(20,12,18,${1 - t / .30})`; c.fillRect(0, 0, W, H); }
  if (t > DURATION - .30) { c.fillStyle = `rgba(20,12,18,${clamp((t - (DURATION - .30)) / .30)})`; c.fillRect(0, 0, W, H); }
}

const F = document.createElement('canvas'); F.width = W; F.height = H;
const fC = F.getContext('2d');
const BL = document.createElement('canvas'); BL.width = 480; BL.height = 270;
const blC = BL.getContext('2d');
function bloom(c) {
  blC.clearRect(0, 0, 480, 270);
  blC.drawImage(F, 0, 0, 480, 270);
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .13;
  c.filter = 'blur(22px)'; c.drawImage(BL, 0, 0, W, H); c.filter = 'none';
  c.restore();
}

window.DURATION = DURATION;
function dust(c, t) {
  const r = mulberry(777);
  c.save();
  for (let i = 0; i < 26; i++) {
    const sp = .3 + r() * .8;
    const x = (r() * W + t * 14 * sp + Math.sin(t * .5 + i) * 22) % W;
    const y = (r() * H + t * 9 * sp) % H;
    const s = .8 + r() * 2.4;
    c.globalAlpha = .10 + .22 * (.5 + .5 * Math.sin(t * 1.4 + i));
    c.fillStyle = i % 5 === 0 ? '#FFE0B0' : '#FFF6E7';
    c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill();
    if (i % 9 === 0) { sparkPath(c, x, y, s * 3.4, t * .3); c.fill(); }
  }
  c.restore();
}
window.renderAt = (t) => {
  ctx.save(); ctx.clearRect(0, 0, W, H);
  compose(fC, t);
  const idx = findScene(t);
  const sc = SCENES[idx];
  const age = t - sc.t0;
  const imp = age < .12 ? (1 - age / .12) : 0;
  ctx.translate(Math.sin(t * 97) * 5 * imp, Math.cos(t * 83) * 4 * imp);
  const punch = 1 + .012 * imp;
  ctx.translate(W / 2, H / 2); ctx.scale(punch, punch); ctx.translate(-W / 2, -H / 2);
  ctx.filter = 'saturate(1.16) contrast(1.05)';
  ctx.drawImage(F, 0, 0);
  ctx.filter = 'none';
  bloom(ctx);
  dust(ctx, t);
  overlay(ctx, t);
  ctx.restore();
  return cv.toDataURL('image/png');
};
window.renderJpeg = (t, q = .95) => {
  ctx.save(); ctx.clearRect(0, 0, W, H);
  compose(fC, t);
  const idx = findScene(t);
  const sc = SCENES[idx];
  const age = t - sc.t0;
  const imp = age < .12 ? (1 - age / .12) : 0;
  ctx.translate(Math.sin(t * 97) * 5 * imp, Math.cos(t * 83) * 4 * imp);
  const punch = 1 + .012 * imp;
  ctx.translate(W / 2, H / 2); ctx.scale(punch, punch); ctx.translate(-W / 2, -H / 2);
  ctx.filter = 'saturate(1.16) contrast(1.05)';
  ctx.drawImage(F, 0, 0);
  ctx.filter = 'none';
  bloom(ctx);
  dust(ctx, t);
  overlay(ctx, t);
  ctx.restore();
  return cv.toDataURL('image/jpeg', q);
};
window.renderFrame = renderAt;
window.SCENES = SCENES;
window.READY = true;
