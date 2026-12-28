// transitions.js — 20+ beat-cut transitions
import { W, H, C, TAU, clamp, easeOut, easeInOut, mulberry, heartPath, starPath } from './core.js';

const rnd = (s, i) => mulberry(s * 131 + i * 977)();

function drawBoth(ctx, A, B, p) { ctx.drawImage(A, 0, 0); ctx.drawImage(B, 0, 0); }
function shake(ctx, amt, t) {
  ctx.translate((Math.sin(t * 90) * amt), (Math.cos(t * 77) * amt));
}
function whiteFlash(ctx, a) { ctx.fillStyle = `rgba(255,249,238,${a})`; ctx.fillRect(-100, -100, W + 200, H + 200); }

export const TRANS = {
  cut(ctx, A, B) { ctx.drawImage(B, 0, 0); },

  whip(ctx, A, B, p, t, dir = 1) {
    const e = easeInOut(p);
    const blur = Math.sin(p * Math.PI) * 26;
    ctx.save();
    ctx.filter = `blur(${blur.toFixed(1)}px)`;
    ctx.translate(-e * W * 1.05 * dir, 0); ctx.drawImage(A, 0, 0);
    ctx.translate(W * 1.05 * dir, 0); ctx.drawImage(B, 0, 0);
    ctx.restore();
    // streaks
    ctx.save(); ctx.globalAlpha = .35 * Math.sin(p * Math.PI); ctx.strokeStyle = '#FFF6E7';
    for (let i = 0; i < 16; i++) {
      const y = rnd(3, i) * H, l = 80 + rnd(5, i) * 380;
      ctx.lineWidth = 1 + rnd(7, i) * 4;
      ctx.beginPath(); ctx.moveTo(dir > 0 ? W - l - p * 200 : p * 200, y); ctx.lineTo(dir > 0 ? W - p * 200 : l + p * 200, y); ctx.stroke();
    }
    ctx.restore();
  },

  zoom(ctx, A, B, p, t) {
    const e = easeInOut(p);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(1 + e * 1.1, 1 + e * 1.1); ctx.globalAlpha = 1 - e * .9; ctx.drawImage(A, -W / 2, -H / 2); ctx.restore();
    ctx.save(); ctx.translate(W / 2, H / 2); const s = .55 + e * .45; ctx.scale(s, s); ctx.globalAlpha = Math.min(1, p * 1.6); ctx.filter = `blur(${(1 - e) * 14}px)`; ctx.drawImage(B, -W / 2, -H / 2); ctx.restore();
    if (p < .25) whiteFlash(ctx, (1 - p / .25) * .25);
  },

  iris(ctx, A, B, p, t, cx = .5, cy = .5) {
    ctx.drawImage(A, 0, 0);
    const e = easeOut(p), R = Math.hypot(W, H) * .62 * e;
    ctx.save();
    ctx.beginPath(); ctx.arc(W * cx, H * cy, R, 0, TAU); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(58,38,48,.65)'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(W * cx, H * cy, R, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,246,231,.9)'; ctx.lineWidth = 26;
    ctx.beginPath(); ctx.arc(W * cx, H * cy, R + 6, 0, TAU); ctx.stroke();
    ctx.restore();
  },

  heart(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeOut(p), s = 40 + e * 760;
    ctx.save(); ctx.beginPath(); heartPath(ctx, W / 2, H / 2 + 20, s); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = .9; ctx.strokeStyle = '#FFF3DC'; ctx.lineWidth = 18;
    ctx.beginPath(); heartPath(ctx, W / 2, H / 2 + 20, s); ctx.stroke(); ctx.restore();
  },

  star(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeOut(p), s = 40 + e * 900;
    ctx.save(); ctx.beginPath(); starPath(ctx, W / 2, H / 2, s, s * .52, 5, -Math.PI / 2 + p * .4); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 12; ctx.beginPath(); starPath(ctx, W / 2, H / 2, s, s * .52, 5, -Math.PI / 2 + p * .4); ctx.stroke(); ctx.restore();
  },

  tear(ctx, A, B, p, t) {
    const e = easeInOut(p), x = W * e;
    ctx.drawImage(A, 0, 0);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(x + 20, -20);
    for (let y = 0; y < H + 40; y += 46) ctx.lineTo(x + (rnd(9, y) - .5) * 74, y);
    ctx.lineTo(W + 50, H + 50); ctx.lineTo(W + 50, -50); ctx.closePath();
    ctx.clip(); ctx.drawImage(B, 0, 0);
    ctx.restore();
    // torn edge
    ctx.save(); ctx.fillStyle = '#FFF8EB';
    ctx.beginPath(); ctx.moveTo(x + 20, -20);
    for (let y = 0; y < H + 40; y += 46) ctx.lineTo(x + (rnd(9, y) - .5) * 74, y);
    ctx.lineTo(x - 18, H + 40); ctx.lineTo(x - 40, -40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(58,38,48,.25)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.globalAlpha = .25; ctx.fillStyle = '#3A2630'; ctx.fillRect(x - 4, 0, 10, H); ctx.restore();
  },

  flip(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeInOut(p);
    const w = W * .5;
    const sx = Math.abs(Math.cos(e * Math.PI));
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(Math.max(.001, sx), 1); ctx.translate(-W / 2, -H / 2);
    ctx.drawImage(e < .5 ? A : B, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = .3; ctx.fillStyle = '#000'; ctx.fillRect(W / 2 - w * sx, 0, w * sx * 2, H); ctx.restore();
  },

  blinds(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const n = 10, e = easeInOut(p);
    for (let i = 0; i < n; i++) {
      const y = i * H / n, h = H / n;
      ctx.save(); ctx.beginPath(); ctx.rect(0, y + h * .5 - h * e * .5, W, h * e); ctx.clip();
      ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(58,38,48,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, y + h * .5 - h * e * .5); ctx.lineTo(W, y + h * .5 - h * e * .5); ctx.stroke(); ctx.restore();
    }
  },

  slices(ctx, A, B, p, t) {
    const e = easeInOut(p);
    ctx.drawImage(A, 0, 0);
    const n = 14;
    for (let i = 0; i < n; i++) {
      const y = i * H / n, h = H / n + 2;
      const off = (rnd(4, i) - .5) * 220 * (1 - e);
      ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, h); ctx.clip();
      ctx.drawImage(B, off * e, 0); ctx.restore();
    }
    ctx.save(); ctx.globalAlpha = .35 * (1 - Math.abs(p - .5) * 2);
    ctx.fillStyle = '#FF5F7A'; ctx.fillRect(-20 + (rnd(2, 1)) * 40, 0, 18, H);
    ctx.fillStyle = '#59E0D0'; ctx.fillRect(W - 40 - (rnd(3, 1)) * 50, 0, 12, H);
    ctx.restore();
  },

  halftone(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const step = 26;
    for (let y = 0; y < H + step; y += step) {
      for (let x = 0; x < W + step; x += step) {
        const d = Math.hypot(x - W / 2, y - H / 2) / 900;
        const th = clamp((p - d * .35) * 2.2);
        if (th <= 0) continue;
        ctx.save(); ctx.beginPath(); ctx.arc(x, y, step * .62 * th, 0, TAU); ctx.clip();
        ctx.drawImage(B, 0, 0); ctx.restore();
      }
    }
  },

  flash(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeOut(clamp(p * 2.4));
    ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.globalAlpha = 1;
    whiteFlash(ctx, Math.max(0, 1 - p * 2.2) * .95 + (p < .6 ? .0 : 0));
  },

  negative(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    if (p < .45) {
      ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#FFF6E7';
      ctx.fillRect(0, 0, W, H); ctx.restore();
      ctx.save(); ctx.globalAlpha = clamp(.2 + p); ctx.drawImage(B, 0, 0); ctx.restore();
    } else {
      ctx.save(); ctx.globalAlpha = easeOut((p - .45) / .55); ctx.drawImage(B, 0, 0); ctx.restore();
    }
  },

  confetti(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeOut(p);
    ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H / 2 + 80, e * 1100, 0, TAU); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    if (p < .8) {
      for (let i = 0; i < 46; i++) {
        const a = rnd(21, i) * TAU, sp = 200 + rnd(22, i) * 900;
        const x = W / 2 + Math.cos(a) * sp * p, y = H / 2 + Math.sin(a) * sp * p + 400 * p * p;
        ctx.save(); ctx.translate(x, y); ctx.rotate(p * 8 + i);
        ctx.fillStyle = ['#FF9DB2', '#FFD166', '#8EDCC3', '#9AA6EC', '#FFF6E7'][i % 5];
        ctx.fillRect(-7, -12, 14, 24); ctx.restore();
      }
    }
  },

  liquid(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeInOut(p);
    ctx.save(); ctx.beginPath();
    const N = 48, R = 60 + e * 1100;
    for (let i = 0; i <= N; i++) {
      const a = i / N * TAU;
      const r = R * (1 + .12 * Math.sin(a * 5 + t * 3) + .06 * Math.cos(a * 3 - t * 2));
      const x = W / 2 + Math.cos(a) * r, y = H / 2 + Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = .5; ctx.strokeStyle = '#FFE0C2'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(W / 2, H / 2, R * 1.01, 0, TAU); ctx.stroke(); ctx.restore();
  },

  ripple(ctx, A, B, p, t) {
    const e = easeInOut(p), n = 40;
    for (let i = 0; i < n; i++) {
      const y = i * H / n, h = H / n + 1;
      const dx = Math.sin(i * .6 + t * 8) * 90 * Math.sin(p * Math.PI);
      ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, h); ctx.clip();
      ctx.drawImage(A, dx, 0);
      if (e > i / n * .6) { ctx.globalAlpha = clamp((e - i / n * .6) * 2); ctx.drawImage(B, dx, 0); }
      ctx.restore();
    }
  },

  page(ctx, A, B, p, t) {
    ctx.drawImage(B, 0, 0);
    const e = easeInOut(p);
    // page peeling from bottom-right
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-10, -10); ctx.lineTo(W + 10, -10);
    ctx.lineTo(W + 10, H + 10); ctx.lineTo(-10, H + 10);
    ctx.closePath();
    ctx.clip();
    ctx.save();
    const k = 1 - e;
    ctx.globalAlpha = 1;
    ctx.translate(W * .5, H * .5);
    ctx.transform(1, -k * .5, -k * .5, 1, 0, 0);
    ctx.translate((e * W) * .6, e * H * .8);
    ctx.drawImage(A, -W * .5, -H * .5);
    ctx.restore();
    ctx.restore();
    // crease
    ctx.save(); ctx.globalAlpha = .5; ctx.strokeStyle = '#FFF8EB'; ctx.lineWidth = 20;
    ctx.beginPath(); ctx.moveTo(W + 20, H * (1 - e) * .35); ctx.lineTo(W * (1 - e * .6), H + 20); ctx.stroke(); ctx.restore();
  },

  sunburst(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeOut(p), N = 14;
    for (let i = 0; i < N; i++) {
      if (i % 2) continue;
      const a0 = i / N * TAU + e * .6, a1 = (i + 1) / N * TAU + e * .6;
      ctx.save(); ctx.beginPath(); ctx.moveTo(W / 2, H / 2);
      ctx.arc(W / 2, H / 2, 1200 * e, a0, a1); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    }
    ctx.save(); ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 8; ctx.globalAlpha = .6;
    for (let i = 0; i < N; i += 2) {
      const a0 = i / N * TAU + e * .6;
      ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.lineTo(W / 2 + Math.cos(a0) * 1200 * e, H / 2 + Math.sin(a0) * 1200 * e); ctx.stroke();
    }
    ctx.restore();
  },

  stamp(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeOutBack(clamp(p * 1.1));
    const s = .8 + e * .2;
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = clamp(p * 3);
    ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = .8 * (1 - p); ctx.strokeStyle = '#FFF6E7'; ctx.lineWidth = 40;
    ctx.strokeRect(-40 + p * 40, -40 + p * 40, W - 80 * p + 40, H - 80 * p + 40); ctx.restore();
    if (p < .3) { ctx.save(); ctx.globalAlpha = (1 - p / .3) * .5; ctx.fillStyle = '#3A2630'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  },

  split(ctx, A, B, p, t) {
    const e = easeInOut(p);
    ctx.drawImage(A, 0, 0);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
    ctx.translate(-e * W / 2, 0); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
    ctx.translate(e * W / 2, 0); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.strokeStyle = '#FFF6E7'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke(); ctx.restore();
  },

  clock(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeInOut(p), a = -Math.PI / 2 + e * TAU;
    ctx.save(); ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.arc(W / 2, H / 2, 1200, -Math.PI / 2, a); ctx.closePath(); ctx.clip();
    ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.strokeStyle = '#FFF6E7'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.lineTo(W / 2 + Math.cos(a) * 1200, H / 2 + Math.sin(a) * 1200); ctx.stroke(); ctx.restore();
  },

  slideup(ctx, A, B, p, t) {
    const e = easeInOut(p);
    ctx.drawImage(A, 0, 0);
    ctx.save(); ctx.translate(0, H * (1 - e)); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = .5; ctx.fillStyle = '#3A2630'; ctx.fillRect(0, H * (1 - e) - 16, W, 16); ctx.restore();
  },

  shutters(ctx, A, B, p, t) {
    ctx.drawImage(A, 0, 0);
    const e = easeInOut(p), R = Math.hypot(W, H) * .75;
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU + e * 1.2;
      ctx.save(); ctx.beginPath(); ctx.moveTo(W / 2, H / 2);
      ctx.arc(W / 2, H / 2, R, a, a + TAU / 12); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    }
    ctx.save(); ctx.globalAlpha = .2; ctx.fillStyle = '#3A2630'; ctx.beginPath(); ctx.arc(W / 2, H / 2, R * e, 0, TAU); ctx.fill(); ctx.restore();
  },
};

function easeOutBack(x) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }

export function applyTransition(name, ctx, A, B, p, t, arg) {
  const fn = TRANS[name] || TRANS.cut;
  fn(ctx, A, B, p, t, arg);
}
