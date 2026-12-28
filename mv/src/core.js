// core.js — drawing primitives, palette, textures, typography, camera
export const W = 1920, H = 1080;
export const TAU = Math.PI * 2;

export const C = {
  ink: '#3A2630', ink2: '#4B3038',
  cream: '#FFF6E7', paper: '#FFFBF2',
  peach: '#FFB38A', coral: '#F0616D', rose: '#FF93A8', blush: '#FFB3BE',
  gold: '#FFC94D', butter: '#FFE08A',
  mint: '#8EDCC3', teal: '#3E9E8C', pine: '#2E6B63',
  sky: '#A8D8E8', blue: '#6FA8DC', periwinkle: '#9AA6EC', night: '#2B2340',
  plum: '#432C46', wine: '#7C2D4E', mauve: '#C9A6D6',
  leaf: '#8CC26A', grass: '#6FAF63',
};

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const inv = (a, b, v) => clamp((v - a) / (b - a));
export const smooth = t => t * t * (3 - 2 * t);
export const easeOut = t => 1 - Math.pow(1 - t, 3);
export const easeIn = t => t * t * t;
export const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOutBack = (t, s = 1.70158) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
export const easeOutElastic = t => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (TAU / 3)) + 1;
export const pulse = (t, at, dur = .35) => { const d = t - at; return d < 0 ? 0 : Math.exp(-d * (3.2 / dur)) * Math.cos(d * 28); };

export function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export const rnd = (seed, n) => mulberry(seed * 9301 + n * 49297)();

// ---------- textures ----------
let _grain, _grain2;
export function grainCanvas() {
  if (_grain) return _grain;
  const s = 320, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const x = cv.getContext('2d'), id = x.createImageData(s, s);
  let seed = 7;
  for (let i = 0; i < id.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = 128 + (((seed >>> 24) / 255) - .5) * 120;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255;
  }
  x.putImageData(id, 0, 0); _grain = cv; return cv;
}
export function grain(ctx, alpha = .045, scale = 1) {
  const p = ctx.createPattern(grainCanvas(), 'repeat');
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = alpha;
  ctx.fillStyle = p; ctx.fillRect(0, 0, W, H); ctx.restore();
}
export function fibers(ctx, n = 90, color = 'rgba(255,255,255,.35)') {
  const r = mulberry(1234);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 1.2;
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, l = 6 + r() * 26, a = r() * TAU;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  ctx.restore();
}
export function vignette(ctx, a = .28, color = '60,30,40') {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .95);
  g.addColorStop(0, `rgba(${color},0)`); g.addColorStop(1, `rgba(${color},${a})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ---------- paths ----------
export function blobPath(ctx, cx, cy, rx, ry, wob = 0.03, n = 26, seed = 3, rot = 0) {
  const r = mulberry(seed);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + rot;
    const k = 1 + (r() - .5) * wob * 2;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    if (i === 0) ctx.moveTo(mx, my);
    const nx = pts[(i + 1) % n], px = pts[(i + 2) % n];
    ctx.quadraticCurveTo(nx[0], nx[1], (nx[0] + px[0]) / 2, (nx[1] + px[1]) / 2);
  }
  ctx.closePath();
}
export function rrect(ctx, x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function capsule(ctx, x1, y1, x2, y2, r) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2);
  ctx.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2);
  ctx.closePath();
}
export function heartPath(ctx, cx, cy, s) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * .78);
  ctx.bezierCurveTo(cx - s * 1.15, cy + s * .02, cx - s * .72, cy - s * 1.02, cx, cy - s * .38);
  ctx.bezierCurveTo(cx + s * .72, cy - s * 1.02, cx + s * 1.15, cy + s * .02, cx, cy + s * .78);
  ctx.closePath();
}
export function starPath(ctx, cx, cy, R, r, n = 5, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = rot + i * Math.PI / n, rr = i % 2 ? r : R;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath();
}
export function sparkPath(ctx, cx, cy, R, rot = 0) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = rot + i * Math.PI / 2;
    ctx.quadraticCurveTo(cx + Math.cos(a + .25) * R * .16, cy + Math.sin(a + .25) * R * .16, cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    const b = a + Math.PI / 2;
    ctx.quadraticCurveTo(cx + Math.cos(b + .25) * R * .16, cy + Math.sin(b + .25) * R * .16, cx + Math.cos(b) * R * .55, cy + Math.sin(b) * R * .55);
  }
  ctx.closePath();
}

// draw with outline + paper shadow
export function inkShape(ctx, pathFn, fill, { lw = 7, color = C.ink, shadow = null, alpha = 1, inner = null } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  if (shadow) { ctx.save(); ctx.shadowColor = shadow.color || 'rgba(58,38,48,.22)'; ctx.shadowBlur = shadow.blur ?? 0; ctx.shadowOffsetX = shadow.x ?? 0; ctx.shadowOffsetY = shadow.y ?? 12; pathFn(); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill(); ctx.restore(); }
  pathFn();
  ctx.fillStyle = fill; ctx.fill();
  if (lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  if (inner) { ctx.save(); pathFn(); ctx.clip(); ctx.globalAlpha *= inner.a ?? .5; ctx.strokeStyle = inner.color || '#fff'; ctx.lineWidth = inner.lw ?? 3; pathFn(); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

export function shadowed(ctx, color = 'rgba(58,38,48,.18)', blur = 24, y = 14) {
  ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = blur; ctx.shadowOffsetY = y;
}

// ---------- backgrounds ----------
export function skyGrad(ctx, top, bottom, {y0 = 0, y1 = H} = {}) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
}
export function radialGlow(ctx, x, y, r, color, inner = null, outer = null) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  if (color.includes('ALPHA')) {
    g.addColorStop(0, color.replace('ALPHA', inner ?? 1));
    g.addColorStop(1, color.replace('ALPHA', outer ?? 0));
  } else if (color.startsWith('rgba(')) {
    const m = color.match(/rgba\(([^,]+),([^,]+),([^,]+),(.+)\)/);
    const a = m ? parseFloat(m[4]) : .5;
    const a0 = (inner != null && inner > 0) ? Math.min(1, a * inner) : a;
    g.addColorStop(0, `rgba(${m[1]},${m[2]},${m[3]},${a0})`);
    g.addColorStop(.55, `rgba(${m[1]},${m[2]},${m[3]},${a0 * .45})`);
    g.addColorStop(1, `rgba(${m[1]},${m[2]},${m[3]},0)`);
  } else {
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  }
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
export function sunRays(ctx, x, y, t, { n = 18, len = 2200, color = 'rgba(255,255,255,.10)', rot = 0, spread = .55 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + t * .04); ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.arc(0, 0, len, a - spread * .09, a + spread * .09);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
export function halftone(ctx, x, y, w, h, { step = 16, r = 4, color = 'rgba(255,255,255,.18)', t = 0 } = {}) {
  ctx.save(); ctx.fillStyle = color;
  for (let yy = y, row = 0; yy < y + h; yy += step, row++) {
    for (let xx = x + (row % 2) * step / 2; xx < x + w; xx += step) {
      const d = Math.hypot(xx - (x + w / 2), yy - (y + h / 2)) / (Math.max(w, h) / 2);
      const rr = r * clamp(1 - d * .8 + .2 * Math.sin(t * 2 + xx * .05), 0, 1.6);
      if (rr <= .2) continue;
      ctx.beginPath(); ctx.arc(xx, yy, rr, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
}

// ---------- text ----------
export function txt(ctx, str, x, y, {
  size = 60, font = 'Kuaile', fill = C.cream, stroke = null, lw = 0,
  align = 'center', baseline = 'middle', rot = 0, alpha = 1, ls = 0, shadow = null, gradient = null, scaleX = 1,
} = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scaleX, 1);
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = align; ctx.textBaseline = baseline;
  ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (shadow) { ctx.shadowColor = shadow.color || 'rgba(58,38,48,.25)'; ctx.shadowBlur = shadow.blur ?? 0; ctx.shadowOffsetY = shadow.y ?? 8; ctx.shadowOffsetX = shadow.x ?? 0; }
  const draw = (fn) => {
    if (!ls) { fn(str, 0, 0); return; }
    const chars = [...str];
    const widths = chars.map(c => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + ls * (chars.length - 1);
    let cx = align === 'center' ? -total / 2 : align === 'right' ? -total : 0;
    chars.forEach((c, i) => { fn(c, cx + widths[i] / 2, 0, align === 'center' && !ls); cx += widths[i] + ls; });
  };
  if (stroke && lw) {
    ctx.strokeStyle = stroke; ctx.lineWidth = lw;
    draw((s, dx, dy) => ctx.strokeText(s, dx, dy));
  }
  if (gradient) {
    const g = ctx.createLinearGradient(0, -size * .6, 0, size * .6);
    gradient.forEach(([p, c]) => g.addColorStop(p, c));
    ctx.fillStyle = g;
  } else ctx.fillStyle = fill;
  draw((s, dx, dy) => ctx.fillText(s, dx, dy));
  ctx.restore();
}

export function measure(ctx, str, size, font = 'Kuaile', ls = 0) {
  ctx.save(); ctx.font = `${size}px ${font}`;
  const chars = [...str];
  const w = chars.reduce((a, c) => a + ctx.measureText(c).width, 0) + ls * Math.max(0, chars.length - 1);
  ctx.restore(); return w;
}

// ---------- camera ----------
export function cam(ctx, { x = 0, y = 0, z = 1, rot = 0, cx = W / 2, cy = H / 2 } = {}) {
  ctx.translate(W / 2 + x, H / 2 + y);
  ctx.rotate(rot); ctx.scale(z, z);
  ctx.translate(-cx, -cy);
}

let _paperTex = null;
export function paperTexture(ctx, alpha = .07, blend = 'multiply') {
  if (!_paperTex) {
    const s = 1024, cv = document.createElement('canvas'); cv.width = cv.height = s;
    const x = cv.getContext('2d');
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, s, s);
    const r = mulberry(99);
    for (let i = 0; i < 160; i++) {
      const px = r() * s, py = r() * s, rr = 20 + r() * 140;
      const g = x.createRadialGradient(px, py, 0, px, py, rr);
      const v = 240 + Math.floor(r() * 15);
      g.addColorStop(0, `rgba(${v},${v - 6},${v - 14},.10)`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(px, py, rr, 0, TAU); x.fill();
    }
    x.strokeStyle = 'rgba(120,100,90,.05)'; x.lineWidth = 1.1;
    for (let i = 0; i < 700; i++) {
      const px = r() * s, py = r() * s, l = 4 + r() * 22, a = r() * TAU;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    _paperTex = cv;
  }
  const p = ctx.createPattern(_paperTex, 'repeat');
  ctx.save(); ctx.globalCompositeOperation = blend; ctx.globalAlpha = alpha;
  ctx.fillStyle = p; ctx.fillRect(0, 0, W, H); ctx.restore();
}
