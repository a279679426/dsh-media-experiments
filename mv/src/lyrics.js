// lyrics.js — karaoke overlay on a paper strip
import { W, H, C, TAU, txt, clamp, easeOut, mulberry } from './core.js';

export const LINES = [
  { t0: 0.20, t1: 3.95, text: '不要跟我分手', size: 80 },
  { t0: 6.32, t1: 7.98, text: '你终于说出口', size: 80 },
  { t0: 8.00, t1: 10.15, text: '我疑心病有一些重', size: 74 },
  { t0: 10.35, t1: 12.02, text: '可能是因为性格', size: 78 },
  { t0: 12.05, t1: 14.05, text: '对爱情观点不同', size: 78 },
  { t0: 14.10, t1: 16.02, text: '不让你等太久', size: 80 },
  { t0: 16.05, t1: 20.15, text: '不会让你难受', size: 84 },
  { t0: 21.22, t1: 23.15, text: '你终于说出口', size: 84 },
  { t0: 23.20, t1: 25.35, text: '你对我感情也很重', size: 74 },
  { t0: 25.40, t1: 27.02, text: '不会因为我性格', size: 76 },
  { t0: 27.10, t1: 28.95, text: '怪异会有所变动', size: 76 },
  { t0: 29.00, t1: 30.95, text: '这次你不能走', size: 84 },
  { t0: 31.00, t1: 33.45, text: '我不会放开手', size: 88 },
];

export function activeLine(t) {
  for (const l of LINES) if (t >= l.t0 - .18 && t <= l.t1 + .25) return l;
  return null;
}

function stripPath(ctx, w, h) {
  const r = 18;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + r, -h / 2);
  ctx.lineTo(w / 2 - r, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  ctx.lineTo(w / 2, h / 2 - r);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  ctx.lineTo(-w / 2 + r, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  ctx.lineTo(-w / 2, -h / 2 + r);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  ctx.closePath();
}

export function drawLyrics(ctx, t, alphaMul = 1) {
  const l = activeLine(t);
  if (!l) return;
  const fadeIn = clamp((t - (l.t0 - .18)) / .2);
  const fadeOut = clamp((l.t1 + .22 - t) / .22);
  const a = Math.min(fadeIn, fadeOut) * alphaMul;
  if (a <= 0) return;
  const chars = [...l.text], n = chars.length, size = l.size;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = `${size}px Kuaile`;
  const ls = size * .07;
  const widths = chars.map(ch => ctx.measureText(ch).width);
  const total = widths.reduce((x, y) => x + y, 0) + ls * (n - 1);
  const cx = W / 2, cy = 986;
  const rot = (Math.round(l.t0 * 3) % 2 ? 1 : -1) * .011;
  const intro = easeOut(clamp((t - l.t0 + .18) / .32));
  const scale = .92 + .08 * intro;
  const bob = Math.sin(t * 3.1) * 2;
  const sw = total + 96, sh = size * 1.1;
  const prog = clamp((t - l.t0 - .02) / Math.max(.4, (l.t1 - l.t0 - .45))) * n;

  ctx.translate(cx, cy + bob); ctx.rotate(rot); ctx.scale(scale, scale);
  // tape ends (behind strip)
  for (const d of [-1, 1]) {
    ctx.save(); ctx.translate(d * (sw / 2 + 26), -sh * .1); ctx.rotate(d * .32);
    ctx.globalAlpha = a * .75; ctx.fillStyle = '#F2D59A';
    ctx.fillRect(-46, -14, 92, 28);
    ctx.globalAlpha = a * .25; ctx.strokeStyle = '#8C6A3A'; ctx.lineWidth = 1;
    for (let i = -46; i < 46; i += 9) { ctx.beginPath(); ctx.moveTo(i, -17); ctx.lineTo(i, 17); ctx.stroke(); }
    ctx.restore();
  }
  // shadow + strip
  ctx.save(); ctx.globalAlpha = a * .3; ctx.fillStyle = '#2A1B26'; ctx.translate(0, 9);
  stripPath(ctx, sw, sh); ctx.fill(); ctx.restore();
  ctx.save();
  stripPath(ctx, sw, sh);
  const pg = ctx.createLinearGradient(0, -sh / 2, 0, sh / 2);
  pg.addColorStop(0, '#FFFDF6'); pg.addColorStop(1, '#FFEFD6');
  ctx.fillStyle = pg; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(58,38,48,.22)'; ctx.stroke();
  ctx.restore();

  // base text
  ctx.font = `${size}px Kuaile`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  ctx.lineWidth = size * .17; ctx.strokeStyle = '#3A2630';
  let xx = -total / 2;
  for (let i = 0; i < n; i++) { ctx.strokeText(chars[i], xx, 0); xx += widths[i] + ls; }
  ctx.fillStyle = '#FFF9EC';
  xx = -total / 2;
  for (let i = 0; i < n; i++) { ctx.fillText(chars[i], xx, 0); xx += widths[i] + ls; }

  // sung chars
  xx = -total / 2;
  for (let i = 0; i < n; i++) {
    const p = clamp(prog - i, 0, 1);
    if (p > 0) {
      ctx.save();
      const pop = p < 1 ? 1 + .16 * Math.sin(p * Math.PI) : 1;
      ctx.translate(xx + widths[i] / 2, 0); ctx.scale(pop, pop); ctx.translate(-(xx + widths[i] / 2), 0);
      ctx.lineWidth = size * .17; ctx.strokeStyle = '#7E2740';
      ctx.strokeText(chars[i], xx, -size * .025);
      const g = ctx.createLinearGradient(0, -size * .52, 0, size * .52);
      g.addColorStop(0, '#FFD35C'); g.addColorStop(.5, '#FF9DB2'); g.addColorStop(1, '#E8455C');
      ctx.fillStyle = g;
      ctx.fillText(chars[i], xx, -size * .025);
      ctx.restore();
    }
    xx += widths[i] + ls;
  }
  // underline + note
  const pr = clamp(prog / n, 0, 1);
  ctx.save();
  ctx.strokeStyle = '#F0616D'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-total / 2 - 6, sh * .42); ctx.lineTo(-total / 2 - 6 + (total + 12) * pr, sh * .42 + Math.sin(t * 3) * 1.2); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.translate(total / 2 + 96, -size * .12 + Math.sin(t * 3.4) * 5); ctx.rotate(-.18 + Math.sin(t * 2.5) * .12);
  txt(ctx, '♪', 0, 0, { size: size * .5, font: 'Kuaile', fill: '#F0616D', stroke: '#3A2630', lw: 6 });
  ctx.restore();
  ctx.restore();
}
