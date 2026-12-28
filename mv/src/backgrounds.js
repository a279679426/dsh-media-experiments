// backgrounds.js — hand-built paper worlds
import { W, H, C, TAU, inkShape, blobPath, rrect, heartPath, starPath, sparkPath, txt, grain, vignette, skyGrad, radialGlow, sunRays, halftone, mulberry, clamp, lerp, easeOut, cam } from './core.js';
import { girl, boy, envelope, stamp, crane, moonFace, paperPlane, origamiBird } from './characters.js';

export const rnd = (s, i) => mulberry(s * 7919 + i * 104729)();

// ---------- shared ----------
export function stars(ctx, t, n = 90, seed = 1, area = [0, 0, W, H * .8], color = 'rgba(255,246,220,') {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const x = area[0] + r() * area[2], y = area[1] + r() * area[3];
    const tw = .35 + .65 * (.5 + .5 * Math.sin(t * (1 + r() * 2) + i));
    const s = .8 + r() * 2.2;
    ctx.fillStyle = color + (tw * .9) + ')';
    if (i % 7 === 0) { sparkPath(ctx, x, y, s * 2.6, t * .3); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); }
  }
}
export function clouds(ctx, t, { y = 300, n = 5, color = '#FFF4E2', alpha = .9, drift = 18, scale = 1, seed = 3, ink = false } = {}) {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const bx = (r() * W * 1.4 - 200 + t * drift * (.4 + r())) % (W + 560) - 180;
    const by = y + (r() - .5) * 120;
    const s = (54 + r() * 78) * scale;
    ctx.save(); ctx.globalAlpha *= alpha;
    // soft shadow
    ctx.save(); ctx.globalAlpha *= .18; ctx.fillStyle = '#4A2F3A';
    ctx.beginPath(); ctx.ellipse(bx, by + s * .38, s * 1.75, s * .22, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.beginPath();
    ctx.moveTo(bx - s * 1.7, by + s * .05);
    const lobes = 5 + Math.floor(r() * 2);
    for (let k = 0; k <= lobes; k++) {
      const a = k / lobes;
      const px = bx - s * 1.55 + a * s * 3.1;
      const pr = s * (.4 + Math.sin(a * Math.PI) * .42 + r() * .1);
      ctx.arc(px, by - Math.sin(a * Math.PI) * s * .28, pr, Math.PI, 0);
    }
    ctx.lineTo(bx + s * 1.72, by + s * .3);
    ctx.quadraticCurveTo(bx + s * 1.72, by + s * .45, bx + s * 1.45, by + s * .45);
    ctx.lineTo(bx - s * 1.45, by + s * .45);
    ctx.quadraticCurveTo(bx - s * 1.72, by + s * .45, bx - s * 1.72, by + s * .3);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    if (ink) { ctx.strokeStyle = 'rgba(58,38,48,.14)'; ctx.lineWidth = 3; ctx.stroke(); }
    // top highlight
    ctx.save(); ctx.globalAlpha *= .35; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = s * .05; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(bx - s * .3, by - s * .34, s * .55, Math.PI * 1.15, Math.PI * 1.55); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
}
export function sea(ctx, t, { y = 720, palette = ['#5A3E63', '#7A4C6A', '#A76A78'], amp = 26, bands = 5 } = {}) {
  for (let b = bands - 1; b >= 0; b--) {
    const yy = y + b * 62;
    const col = palette[b % palette.length];
    ctx.beginPath(); ctx.moveTo(-50, yy + 200);
    for (let x = -50; x <= W + 50; x += 40) {
      const w = Math.sin(x * .004 + t * (.6 + b * .18) + b * 1.7) * amp * (.35 + b * .18);
      ctx.lineTo(x, yy + w);
    }
    ctx.lineTo(W + 50, H + 100); ctx.lineTo(-50, H + 100); ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,220,.25)'; ctx.lineWidth = 2.5; ctx.stroke();
    // sparkle lines
    ctx.save(); ctx.globalAlpha = .25; ctx.strokeStyle = '#FFE9C9'; ctx.lineWidth = 3;
    for (let k = 0; k < 8; k++) {
      const x = ((k * 263 + b * 91 + t * (18 + b * 6)) % (W + 200)) - 100;
      const y2 = yy + 14 + k % 3 * 18;
      ctx.beginPath(); ctx.moveTo(x, y2); ctx.lineTo(x + 38, y2); ctx.stroke();
    }
    ctx.restore();
  }
}
export function hills(ctx, t, { y = 720, palette = ['#F0A67E', '#D98A72', '#A96A72'], amp = 60, scale = 1 } = {}) {
  palette.forEach((col, i) => {
    const yy = y + i * 70 * scale;
    const a = amp * (1 - i * .18);
    ctx.beginPath(); ctx.moveTo(-100, yy + 260);
    ctx.bezierCurveTo(260, yy - a, 620, yy + a * .7, 980, yy - a * .4);
    ctx.bezierCurveTo(1320, yy - a * 1.1, 1660, yy + a * .5, 2020, yy - a * .3);
    ctx.lineTo(2020, H + 200); ctx.lineTo(-100, H + 200); ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = 'rgba(58,38,48,.35)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.globalAlpha = .18; ctx.fillStyle = '#FFF3DE';
    for (let k = 0; k < 12; k++) {
      const x = (k * 173 + i * 71) % W, yy2 = yy + 40 + (k % 3) * 22;
      ctx.beginPath(); ctx.ellipse(x, yy2, 34, 6, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  });
}
export function rain(ctx, t, n = 160, { alpha = .35, speed = 900, slant = .18, seed = 5, color = '#CFE6F2' } = {}) {
  const r = mulberry(seed);
  ctx.save(); ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y0 = (r() * H + t * speed * (.6 + r() * .8)) % (H + 200) - 100;
    const l = 24 + r() * 42;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x - l * slant, y0 + l); ctx.stroke();
  }
  ctx.restore();
}
export function petals(ctx, t, n = 26, { seed = 9, color = '#FFB3C2', area = [0, 0, W, H], size = 10, drift = 40, fall = 46 } = {}) {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const x = (r() * area[2] + area[0] + Math.sin(t * .8 + i) * 40 + t * drift * (r() - .5) * .3) % (area[2] + 100);
    const y = (r() * area[3] + area[1] + t * fall * (.5 + r())) % (area[3] + 120) - 60;
    const s = size * (.6 + r());
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + r()) + i);
    ctx.globalAlpha = .8; ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, s, s * .55, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}
export function bokeh(ctx, t, n = 18, { seed = 11, color = 'rgba(255,236,190,', rmin = 14, rmax = 46 } = {}) {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = (r() * H + t * 12) % H, rr = rmin + r() * (rmax - rmin);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rr);
    g.addColorStop(0, color + '0.5)'); g.addColorStop(1, color + '0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill();
  }
}
export function speedLines(ctx, t, { cx = W / 2, cy = H / 2, n = 40, color = 'rgba(255,255,255,.35)', r0 = 420 } = {}) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
  const r = mulberry(41);
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, rr = r0 + r() * 700, l = 60 + r() * 180;
    ctx.lineWidth = 1 + r() * 3;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    ctx.lineTo(cx + Math.cos(a) * (rr + l), cy + Math.sin(a) * (rr + l)); ctx.stroke();
  }
  ctx.restore();
}
export function paperGrain(ctx, a = .06) { grain(ctx, a); }
export function edgeLight(ctx, { color = 'rgba(255,240,210,.5)', w = 26 } = {}) {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,240,210,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, H);
}

// ---------- worlds ----------
export function worldCliff(ctx, t, opt = {}) {
  const { moonX = 1450, moonY = 250, zoom = 1, warm = .35 } = opt;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241D45'); g.addColorStop(.42, '#5A3A6E'); g.addColorStop(.72, '#C06A7A'); g.addColorStop(1, '#F0A07A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialGlow(ctx, moonX, moonY + 40, 760, `rgba(255,205,150,${.45 + warm * .15})`, .9);
  stars(ctx, t, 100, 12, [0, 0, W, H * .55]);
  // moon
  ctx.save();
  ctx.translate(moonX, moonY); ctx.rotate(t * .008);
  ctx.save(); ctx.shadowColor = 'rgba(255,225,170,.85)'; ctx.shadowBlur = 70;
  ctx.beginPath(); ctx.arc(0, 0, 132, 0, TAU); ctx.fillStyle = '#FFEFC6'; ctx.fill(); ctx.restore();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(90,60,60,.35)'; ctx.beginPath(); ctx.arc(0, 0, 132, 0, TAU); ctx.stroke();
  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#C99A72';
  for (const [x, y, r] of [[-40, -30, 18], [30, 20, 26], [-10, 55, 12], [52, -46, 10]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore(); ctx.restore();
  clouds(ctx, t, { y: moonY + 130, n: 4, color: '#8B5F86', alpha: .5, drift: 8, seed: 21 });
  // horizon glow
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const hg = ctx.createLinearGradient(0, 620, 0, 780);
  hg.addColorStop(0, 'rgba(255,190,150,0)'); hg.addColorStop(1, 'rgba(255,190,150,.35)');
  ctx.fillStyle = hg; ctx.fillRect(0, 620, W, 180); ctx.restore();
  // sea
  sea(ctx, t, { y: 690, palette: ['#3A2A58', '#4C3868', '#5F4676'], amp: 20 });
  // cliff / post office silhouette at left
  ctx.save();
  ctx.translate(300, 720);
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-380, 230); ctx.lineTo(-320, -10); ctx.lineTo(-140, -45); ctx.lineTo(90, -10);
    ctx.lineTo(180, 70); ctx.lineTo(210, 230); ctx.closePath();
  }, '#241B2E', { lw: 5 });
  // rim light on cliff
  ctx.save(); ctx.strokeStyle = 'rgba(255,200,160,.5)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-140, -45); ctx.lineTo(-320, -10); ctx.stroke(); ctx.restore();
  // little post office
  inkShape(ctx, () => rrect(ctx, -130, -180, 180, 150, 8), '#3B2A47', { lw: 5 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-152, -176); ctx.lineTo(-40, -252); ctx.lineTo(74, -176); ctx.closePath(); }, '#7A3E52', { lw: 5 });
  ctx.save(); ctx.shadowColor = 'rgba(255,220,150,.9)'; ctx.shadowBlur = 26; ctx.fillStyle = '#FFD98F';
  ctx.fillRect(-104, -150, 44, 44); ctx.fillRect(-34, -150, 44, 44); ctx.restore();
  ctx.fillStyle = '#FFD98F'; ctx.fillRect(-18, -70, 40, 40);
  // antenna
  ctx.strokeStyle = '#241B2E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-40, -252); ctx.lineTo(-40, -330); ctx.stroke();
  ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(-40, -336, 8, 0, TAU); ctx.fill();
  ctx.restore();
  // beam
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(260, 390);
  ctx.rotate(Math.sin(t * .6) * .5 - .2);
  const bg2 = ctx.createLinearGradient(0, 0, 950, 0);
  bg2.addColorStop(0, 'rgba(255,225,160,.28)'); bg2.addColorStop(1, 'rgba(255,225,160,0)');
  ctx.fillStyle = bg2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(950, -210); ctx.lineTo(950, 210); ctx.closePath(); ctx.fill();
  ctx.restore();
  bokeh(ctx, t, 12, { seed: 33, color: 'rgba(255,220,170,' });
  // foreground grass
  ctx.save(); ctx.fillStyle = '#1E1628';
  for (let i = 0; i < 60; i++) {
    const x = i * 34 - 20, h = 60 + (i * 53 % 120);
    ctx.beginPath(); ctx.moveTo(x, 1080); ctx.quadraticCurveTo(x + 10 + Math.sin(t + i) * 6, 1080 - h * .6, x + 24, 1080 - h);
    ctx.quadraticCurveTo(x + 12, 1080 - h * .5, x + 10, 1080); ctx.fill();
  }
  ctx.restore();
  return { y: 720 };
}

export function worldHills(ctx, t, opt = {}) {
  const { sunY = 260, palette = ['#FFC98F', '#F0A67E', '#D0796F'], skyTop = '#FFE7C2', skyBot = '#FFB894' } = opt;
  skyGrad(ctx, skyTop, skyBot);
  radialGlow(ctx, 1400, sunY, 720, 'rgba(255,250,214,.95)', 0);
  sunRays(ctx, 1400, sunY, t, { n: 22, color: 'rgba(255,255,255,.14)', rot: .2 });
  stars(ctx, t, 26, 44, [0, 0, W, H * .35], 'rgba(255,255,255,');
  clouds(ctx, t, { y: 300, n: 5, color: '#FFEFD8', alpha: .85, drift: 12, seed: 52 });
  hills(ctx, t, { y: 640, palette, amp: 70 });
  return { y: 760 };
}
export function worldRoom(ctx, t) {
  // wall
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#F6D3B0'); g.addColorStop(1, '#EBB58F');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // window
  ctx.save(); ctx.translate(1330, 330);
  inkShape(ctx, () => rrect(ctx, -230, -230, 460, 470, 18), '#2B2440', { lw: 14 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-230, -230, 460, 470, 18); ctx.clip();
  skyGrad(ctx, '#2C2444', '#7C4A66', { y0: -230, y1: 240 });
  stars(ctx, t, 40, 7, [-230, -230, 460, 260]);
  ctx.fillStyle = '#FFE4A9'; ctx.beginPath(); ctx.arc(80, -90, 52, 0, TAU); ctx.fill();
  clouds(ctx, t, { y: 120, n: 2, color: 'rgba(255,230,210,.5)', alpha: .5, drift: 6, seed: 3 });
  ctx.restore();
  // muntins
  ctx.strokeStyle = C.ink; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(0, -230); ctx.lineTo(0, 240); ctx.moveTo(-230, 10); ctx.lineTo(230, 10); ctx.stroke();
  // curtains
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-250, -250); ctx.bezierCurveTo(-360, -40, -300, 160, -270, 250); ctx.lineTo(-180, 250); ctx.bezierCurveTo(-220, 40, -210, -120, -190, -250); ctx.closePath(); }, '#F07C86', { lw: 8 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(250, -250); ctx.bezierCurveTo(360, -40, 300, 160, 270, 250); ctx.lineTo(180, 250); ctx.bezierCurveTo(220, 40, 210, -120, 190, -250); ctx.closePath(); }, '#F07C86', { lw: 8 });
  ctx.restore();
  // poster wall
  for (const [x, y, r, c, label] of [[430, 300, -.06, '#9AD7C0', 'LOVE'], [610, 420, .05, '#FFD98F', 'POST'], [260, 470, -.03, '#F6A7B4', '01']]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    inkShape(ctx, () => rrect(ctx, -95, -120, 190, 240, 6), '#FFF8E9', { lw: 6, shadow: { y: 10, blur: 14 } });
    inkShape(ctx, () => rrect(ctx, -78, -103, 156, 150, 3), c, { lw: 4 });
    txt(ctx, label, 0, 88, { size: 44, font: 'QingKe', fill: C.ink });
    ctx.restore();
  }
  // string lights
  ctx.save(); ctx.strokeStyle = 'rgba(58,38,48,.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 80); ctx.quadraticCurveTo(500, 160, 1000, 60); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 110, y = 80 + Math.sin(i / 9 * Math.PI) * 70 + 20;
    ctx.fillStyle = i % 2 ? '#FFD98F' : '#FFB3C2';
    ctx.shadowColor = 'rgba(255,220,150,.9)'; ctx.shadowBlur = 18;
    ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // desk
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-60, 780); ctx.lineTo(W + 60, 740); ctx.lineTo(W + 60, 1010); ctx.lineTo(-60, 1040); ctx.closePath(); }, '#C98C63', { lw: 10 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-60, 780); ctx.lineTo(W + 60, 740); ctx.lineTo(W + 60, 800); ctx.lineTo(-60, 842); ctx.closePath(); }, '#E0A87C', { lw: 6 });
  return { deskY: 800 };
}
export function worldStation(ctx, t, opt = {}) {
  const { dusk = true } = opt;
  skyGrad(ctx, dusk ? '#3A2A52' : '#FFD8B0', dusk ? '#F0907C' : '#FFE7C6');
  radialGlow(ctx, 320, 360, 760, 'rgba(255,200,140,.55)', 0);
  stars(ctx, t, dusk ? 45 : 0, 5, [0, 0, W, 300], 'rgba(255,255,255,');
  clouds(ctx, t, { y: 260, n: 4, color: dusk ? 'rgba(255,190,170,.55)' : '#FFF1DA', alpha: .7, drift: 10, seed: 15 });
  // city silhouette
  const r = mulberry(66);
  ctx.save(); ctx.fillStyle = dusk ? '#3E2F52' : '#B98C8A';
  for (let x = -50; x < W + 100; x += 70) {
    const h = 110 + r() * 240;
    ctx.fillRect(x, 660 - h, 56, h + 60);
    ctx.fillStyle = dusk ? 'rgba(255,200,130,.65)' : 'rgba(255,240,210,.5)';
    for (let k = 0; k < 6; k++) if (r() > .45) ctx.fillRect(x + 10 + (k % 2) * 22, 680 - h + 20 + Math.floor(k / 2) * 34, 12, 16);
    ctx.fillStyle = dusk ? '#3E2F52' : '#B98C8A';
  }
  ctx.restore();
  // rails
  ctx.save(); ctx.strokeStyle = '#5A4658'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-50, 846); ctx.lineTo(W + 50, 842); ctx.moveTo(-50, 880); ctx.lineTo(W + 50, 876); ctx.stroke();
  ctx.globalAlpha = .5; ctx.strokeStyle = '#3E2F52'; ctx.lineWidth = 5;
  for (let x = -20; x < W + 50; x += 54) { ctx.beginPath(); ctx.moveTo(x, 830); ctx.lineTo(x, 892); ctx.stroke(); }
  ctx.restore();
  // platform
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-50, 930); ctx.lineTo(W + 50, 920); ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.closePath(); }, '#8A6579', { lw: 9 });
  ctx.save(); ctx.globalAlpha = .3; ctx.fillStyle = '#FFE9C9';
  for (let i = 0; i < 16; i++) ctx.fillRect(i * 130, 950 + (i % 2) * 18, 90, 8);
  ctx.restore();
  // yellow safety line
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-50, 918); ctx.lineTo(W + 50, 908); ctx.lineTo(W + 50, 930); ctx.lineTo(-50, 940); ctx.closePath(); }, '#FFD166', { lw: 4 });
  // roof
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-50, 80); ctx.lineTo(W + 50, 50); ctx.lineTo(W + 50, 140); ctx.lineTo(-50, 170); ctx.closePath(); }, '#3A2A44', { lw: 6 });
  for (const x of [250, 700, 1150, 1600]) {
    ctx.strokeStyle = '#3A2A44'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(x, 160); ctx.lineTo(x, 910); ctx.stroke();
    ctx.save(); ctx.globalAlpha = .9; ctx.fillStyle = '#FFE3A1';
    ctx.shadowColor = 'rgba(255,225,160,.9)'; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.arc(x, 186, 15, 0, TAU); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#FFE3A1';
    ctx.beginPath(); ctx.moveTo(x, 190); ctx.lineTo(x - 120, 900); ctx.lineTo(x + 120, 900); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // bench
  ctx.save(); ctx.translate(1450, 900);
  inkShape(ctx, () => rrect(ctx, -140, -20, 280, 34, 10), '#B07A54', { lw: 7 });
  inkShape(ctx, () => rrect(ctx, -140, -76, 280, 26, 10), '#B07A54', { lw: 6 });
  ctx.strokeStyle = '#5A3E2E'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-110, 14); ctx.lineTo(-110, 80); ctx.moveTo(110, 14); ctx.lineTo(110, 80); ctx.stroke();
  ctx.restore();
  // vending machine
  ctx.save(); ctx.translate(1780, 800);
  inkShape(ctx, () => rrect(ctx, -70, -160, 140, 260, 10), '#F0616D', { lw: 7 });
  inkShape(ctx, () => rrect(ctx, -54, -140, 108, 150, 6), '#FFF1D6', { lw: 4 });
  ctx.restore();
  // clock
  ctx.save(); ctx.translate(960, 280);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 74, 0, TAU); }, '#FFF6E7', { lw: 8 });
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU); ctx.stroke();
  const a1 = t * 1.3, a2 = t * .2;
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a2) * 32, Math.sin(a2) * 32); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a1) * 44, Math.sin(a1) * 44); ctx.stroke();
  ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(0, 0, 7, 0, TAU); ctx.fill();
  ctx.restore();
  return { platformY: 930 };
}
export function worldRain(ctx, t) {
  skyGrad(ctx, '#1F2338', '#3C3350');
  radialGlow(ctx, 1550, 220, 520, 'rgba(255,190,150,.25)', 0);
  // buildings
  const r = mulberry(77);
  for (let i = 0; i < 7; i++) {
    const x = -60 + i * 280, h = 300 + r() * 300;
    inkShape(ctx, () => rrect(ctx, x, 700 - h, 250, h + 80, 10), i % 2 ? '#2E2A44' : '#39304C', { lw: 6 });
    for (let k = 0; k < 12; k++) {
      if (r() > .45) {
        ctx.fillStyle = r() > .5 ? 'rgba(255,214,140,.85)' : 'rgba(255,150,170,.7)';
        ctx.fillRect(x + 24 + (k % 3) * 74, 730 - h + Math.floor(k / 3) * 62, 42, 34);
      }
    }
  }
  // neon signs
  ctx.save(); ctx.translate(300, 350); ctx.rotate(-.04);
  inkShape(ctx, () => rrect(ctx, -120, -50, 240, 100, 12), '#FF8FA3', { lw: 8, shadow: { color: 'rgba(255,120,150,.7)', blur: 40, y: 0 } });
  txt(ctx, '回 信', 0, 0, { size: 62, font: 'QingKe', fill: '#FFF6E7' });
  ctx.restore();
  // street
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-50, 720); ctx.lineTo(W + 50, 720); ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.closePath(); }, '#252239', { lw: 8 });
  // puddles
  for (const [x, y, w, h] of [[300, 900, 300, 40], [1050, 960, 420, 46], [1550, 860, 240, 32]]) {
    ctx.save(); ctx.globalAlpha = .5; ctx.fillStyle = '#5A4A72';
    ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = .7; ctx.strokeStyle = 'rgba(255,220,180,.5)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(x, y - 6, w * .5, h * .4, 0, 0, Math.PI); ctx.stroke();
    ctx.restore();
  }
  rain(ctx, t, 220, { alpha: .3, speed: 1100 });
  return { groundY: 980 };
}
export function worldSpace(ctx, t) {
  const g = ctx.createRadialGradient(W * .6, H * .45, 80, W * .6, H * .45, 1100);
  g.addColorStop(0, '#4A3B6B'); g.addColorStop(.45, '#2B2340'); g.addColorStop(1, '#191426');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  stars(ctx, t, 160, 88, [0, 0, W, H]);
  // nebula
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  radialGlow(ctx, 500, 300, 420, 'rgba(255,140,180,.14)', 0);
  radialGlow(ctx, 1300, 700, 520, 'rgba(120,200,255,.12)', 0);
  ctx.restore();
  // planets
  ctx.save(); ctx.translate(320, 240);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); }, '#E8A07E', { lw: 5 });
  ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#C97A60';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(0, -40 + i * 26, 66, 8, .1, 0, TAU); ctx.fill(); }
  ctx.restore(); ctx.restore();
  // ring planet
  ctx.save(); ctx.translate(1580, 260); ctx.rotate(-.3);
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 120, 34, 0, 0, TAU); }, 'rgba(255,220,170,.5)', { lw: 6 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 56, 0, TAU); }, '#9AA6EC', { lw: 5 });
  ctx.restore();
  // paper clouds
  clouds(ctx, t, { y: 760, n: 3, color: 'rgba(255,240,220,.10)', alpha: .8, drift: 4, seed: 4, ink: false });
  return {};
}
export function worldBoard(ctx, t) {
  // cork board
  skyGrad(ctx, '#1E1A2C', '#2C2338');
  ctx.save(); ctx.translate(960, 470); ctx.rotate(-.02);
  inkShape(ctx, () => rrect(ctx, -720, -400, 1440, 800, 14), '#B98056', { lw: 12, shadow: { y: 20, blur: 40 } });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-720, -400, 1440, 800, 14); ctx.clip();
  ctx.globalAlpha = .25;
  for (let i = 0; i < 60; i++) {
    const r = mulberry(300 + i);
    ctx.fillStyle = i % 2 ? '#D4A074' : '#9A6744';
    ctx.beginPath(); ctx.ellipse(-700 + r() * 1400, -380 + r() * 760, 20 + r() * 70, 12 + r() * 40, r() * TAU, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // polaroids
  const photos = [[-430, -180, -.08], [-150, -240, .05], [180, -160, -.04], [420, -230, .07], [-380, 130, .06], [-60, 90, -.03], [260, 150, .02], [500, 60, -.06]];
  photos.forEach(([x, y, r], i) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    inkShape(ctx, () => rrect(ctx, -100, -120, 200, 250, 6), '#FFF8E9', { lw: 5, shadow: { y: 14, blur: 20 } });
    const cc = ['#E7A6B4', '#9AD7C0', '#FFD98F', '#9AA6EC'][i % 4];
    inkShape(ctx, () => rrect(ctx, -84, -104, 168, 160, 3), cc, { lw: 4 });
    // simple portraits
    ctx.save(); ctx.translate(0, 10); ctx.globalAlpha = .85;
    ctx.fillStyle = '#3A2A34';
    ctx.beginPath(); ctx.arc(0, -6, 34, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 58, 52, 40, 0, Math.PI, 0); ctx.fill();
    ctx.restore();
    txt(ctx, i % 2 ? '???' : '♡', 0, 104, { size: 44, font: 'Kuaile', fill: C.coral });
    // pin
    ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(0, -110, 10, 0, TAU); ctx.fill();
    ctx.restore();
  });
  // red strings
  ctx.save(); ctx.strokeStyle = '#E1465C'; ctx.lineWidth = 5; ctx.globalAlpha = .9; ctx.lineCap = 'round';
  const pins = [[-430, -290], [-150, -350], [180, -270], [420, -340], [-380, 20], [-60, -20], [260, 40], [500, -50]];
  for (let i = 0; i < pins.length - 1; i++) {
    const a = pins[i], b = pins[i + 1];
    ctx.beginPath(); ctx.moveTo(a[0] + 960, a[1] + 470);
    const mx = (a[0] + b[0]) / 2 + 960, my = (a[1] + b[1]) / 2 + 470 + 40;
    ctx.quadraticCurveTo(mx, my, b[0] + 960, b[1] + 470); ctx.stroke();
  }
  ctx.restore();
  // big question marks
  txt(ctx, '?', 700, 300, { size: 240, font: 'QingKe', fill: 'rgba(255,246,231,.09)', rot: .12 });
  txt(ctx, '?', 120, 700, { size: 180, font: 'QingKe', fill: 'rgba(255,246,231,.08)', rot: -.1 });
  ctx.restore();
  // spotlight
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  radialGlow(ctx, 960, 420, 620, 'rgba(255,235,200,.16)', 0);
  ctx.restore();
  return { cx: 960, cy: 470 };
}
export function worldFlower(ctx, t) {
  skyGrad(ctx, '#FFE6C7', '#FFC3A8');
  radialGlow(ctx, 400, 200, 600, 'rgba(255,250,220,.8)', 0);
  clouds(ctx, t, { y: 220, n: 4, color: '#FFF6E7', alpha: .9, drift: 14, seed: 71 });
  // giant flowers
  const r = mulberry(72);
  for (let i = 0; i < 7; i++) {
    const x = 80 + i * 280 + r() * 80, h = 300 + r() * 220, bend = (r() - .5) * 80;
    ctx.save(); ctx.translate(x, 980);
    ctx.strokeStyle = '#4E7B52'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(bend * .4, -h * .5, bend, -h); ctx.stroke();
    // leaves
    for (const d of [-1, 1]) {
      ctx.save(); ctx.translate(bend * .3, -h * .45); ctx.rotate(d * .8);
      inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(d * 44, 0, 52, 22, 0, 0, TAU); }, '#7FB86A', { lw: 5 }); ctx.restore();
    }
    ctx.translate(bend, -h);
    const col = ['#FF9DB2', '#FFD166', '#F07C86', '#C9A6D6'][i % 4];
    for (let k = 0; k < 7; k++) {
      ctx.save(); ctx.rotate(k / 7 * TAU + Math.sin(t * .5 + i) * .04);
      inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -52, 32, 56, 0, 0, TAU); }, col, { lw: 5 });
      ctx.restore();
    }
    inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); }, '#FFE08A', { lw: 5 });
    ctx.restore();
  }
  // foreground grass
  ctx.save(); ctx.fillStyle = '#6FAF63';
  for (let i = 0; i < 90; i++) {
    const x = i * 24 + 8, h = 60 + (i * 37 % 90);
    ctx.beginPath(); ctx.moveTo(x, 1080); ctx.quadraticCurveTo(x + 6, 1080 - h * .6, x + 18, 1080 - h); ctx.quadraticCurveTo(x + 8, 1080 - h * .5, x + 8, 1080); ctx.fill();
  }
  ctx.restore();
  petals(ctx, t, 30, { color: '#FFC2CE', size: 12, fall: 30, drift: 60 });
  return { groundY: 1000 };
}
export function worldKaleido(ctx, t) {
  ctx.fillStyle = '#221C33'; ctx.fillRect(0, 0, W, H);
  const panels = 8;
  for (let i = 0; i < panels; i++) {
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(i / panels * TAU + t * .1);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 900, -Math.PI / panels, Math.PI / panels); ctx.closePath();
    ctx.clip();
    const g = ctx.createRadialGradient(0, 0, 100, 0, 0, 900);
    g.addColorStop(0, i % 2 ? '#6B4E86' : '#8A5A7A'); g.addColorStop(1, '#2A2138');
    ctx.fillStyle = g; ctx.fillRect(-900, -900, 1800, 1800);
    // portrait
    ctx.translate(0, 120); ctx.rotate(Math.PI / 2);
    girl(ctx, 0, 260, 300, { expr: ['smile', 'shy', 'angry', 'sad', 'dazzle', 'pout', 'cry', 'wink'][i % 8], sway: Math.sin(t + i) * .3 });
    ctx.restore();
  }
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  radialGlow(ctx, W / 2, H / 2, 500, 'rgba(255,220,180,.18)', 0);
  ctx.restore();
  return {};
}
export function worldTrainDoor(ctx, t) {
  skyGrad(ctx, '#2A2440', '#4A3350');
  // train body
  inkShape(ctx, () => rrect(ctx, -100, 120, W + 200, 900, 30), '#F4E6CF', { lw: 12 });
  inkShape(ctx, () => rrect(ctx, -100, 120, W + 200, 120, 30), '#F2727C', { lw: 10 });
  // windows
  for (const x of [180, 620, 1060, 1500]) {
    inkShape(ctx, () => rrect(ctx, x, 300, 260, 240, 18), '#3A3152', { lw: 8 });
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, 300, 260, 240, 18); ctx.clip();
    stars(ctx, t, 12, x, [x, 300, 260, 240]);
    ctx.restore();
  }
  // doors
  for (const dx of [-1, 1]) {
    inkShape(ctx, () => rrect(ctx, dx === -1 ? 760 : 1040, 560, 120, 470, 14), '#E7D6BE', { lw: 9 });
    ctx.fillStyle = '#4A3A4E'; ctx.fillRect(dx === -1 ? 810 : 1090, 640, 18, 320);
  }
  txt(ctx, '回 信 号', 960, 505, { size: 44, font: 'QingKe', fill: C.ink });
  return {};
}
export function worldMoonSeat(ctx, t) {
  worldSpace(ctx, t);
  // big crescent moon
  ctx.save(); ctx.translate(1060, 760); ctx.rotate(-.08);
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.arc(0, 0, 420, .42 * Math.PI, 1.58 * Math.PI);
    ctx.arc(150, 0, 350, 1.5 * Math.PI, .5 * Math.PI, true); ctx.closePath();
  }, '#FFE1A0', { lw: 10, shadow: { color: 'rgba(255,220,150,.35)', blur: 60, y: 0 } });
  ctx.restore();
  return { seatY: 700 };
}
