// stage.js — shot registry + shared staging helpers
import { W, H, C, TAU, inkShape, rrect, heartPath, starPath, txt, measure, mulberry, clamp, lerp, easeInOut, easeOut, cam, radialGlow } from './core.js';

export const SCENES = [];
export const SHOT = (t0, t1, tr, draw, opts = {}) => { SCENES.push({ t0, t1, tr, draw, trd: opts.trd ?? .26, ...opts }); };

// camera push/pull within a shot
export function camPush(ctx, lt, dur, o = {}) {
  const { z0 = 1.02, z1 = 1.09, x0 = 0, x1 = 0, y0 = 0, y1 = 0, rot = 0, shake = 0, seed = 1 } = o;
  const p = clamp(lt / dur);
  const e = easeInOut(p);
  const z = lerp(z0, z1, e);
  let sx = 0, sy = 0;
  if (shake) {
    sx = Math.sin(lt * 61 + seed) * shake * (1 - p * .4);
    sy = Math.cos(lt * 47 + seed) * shake * (1 - p * .4);
  }
  ctx.translate(W / 2 + lerp(x0, x1, e) + sx, H / 2 + lerp(y0, y1, e) + sy);
  ctx.rotate(rot * (p - .5) * 2 * .3 + rot * .0);
  ctx.scale(z, z);
  ctx.translate(-W / 2, -H / 2);
}
export function drift(ctx, lt, o = {}) {
  const { x = 0, y = 0, z = 1.03, rot = 0, speed = 1 } = o;
  ctx.translate(W / 2 + x + Math.sin(lt * .6 * speed) * 12, H / 2 + y + Math.cos(lt * .5 * speed) * 8);
  ctx.rotate(rot + Math.sin(lt * .4) * .004);
  ctx.scale(z + Math.sin(lt * .5) * .01, z + Math.sin(lt * .5) * .01);
  ctx.translate(-W / 2, -H / 2);
}
export function vHatch(ctx, { color = 'rgba(58,38,48,.10)', gap = 14, w = 2 } = {}) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w;
  for (let x = -H; x < W + H; x += gap) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H, H); ctx.stroke(); }
  ctx.restore();
}
export function glowText(ctx, text, x, y, o = {}) {
  const { size = 120, font = 'QingKe', fill = '#FFF6E7', stroke = C.ink, lw = 14, rot = 0, ls = 4, shadow = true, alpha = 1 } = o;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (shadow) {
    ctx.save(); ctx.translate(10, 14); ctx.globalAlpha *= .3;
    txt(ctx, text, x, y, { size, font, fill: '#3A2630', rot, ls, scaleX: o.scaleX });
    ctx.restore();
  }
  txt(ctx, text, x, y, { size, font, fill, stroke, lw, rot, ls, scaleX: o.scaleX });
  ctx.restore();
}
export function vignetteSoft(ctx, a = .35) {
  const g = ctx.createRadialGradient(W / 2, H * .48, H * .32, W / 2, H * .48, H * .95);
  g.addColorStop(0, 'rgba(40,20,30,0)'); g.addColorStop(1, `rgba(40,20,30,${a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
export function radialBurst(ctx, cx, cy, t, { color = 'rgba(255,246,231,.12)', n = 28, rot = 0 } = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot + t * .03);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.arc(0, 0, 1800, a, a + .06); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
export function paperPanel(ctx, lt, dur, { x = 60, y = 60, w = W - 120, h = H - 190, rot = 0, color = '#FFF8E9' } = {}) {
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(rot);
  const p = easeOut(clamp(lt / .4));
  ctx.scale(.94 + .06 * p, .94 + .06 * p);
  ctx.globalAlpha = p;
  ctx.save(); ctx.globalAlpha *= .3; ctx.fillStyle = '#2A1B26';
  ctx.fillRect(-w / 2 + 10, -h / 2 + 16, w, h); ctx.restore();
  ctx.fillStyle = color; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}
export function handShadow(ctx, x, y, s, a = .18) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#2A1B26';
  ctx.beginPath(); ctx.ellipse(x, y, s, s * .1, 0, 0, TAU); ctx.fill(); ctx.restore();
}
export function easeOutBack(t) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
export function pop(lt, at, dur = .35) { return easeOutBack(clamp((lt - at) / dur)); }
export function flicker(t, seed = 0) { return .8 + .2 * Math.sin(t * 37 + seed) * Math.sin(t * 13 + seed * 2); }
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
