// shots_a.js — 0.0 → 20.7s
import { W, H, C, TAU, inkShape, blobPath, rrect, heartPath, starPath, sparkPath, txt, measure, mulberry, clamp, lerp, easeOut, easeInOut, skyGrad, radialGlow, sunRays, halftone, grain, cam, capsule } from './core.js';
import { girl, boy, envelope, stamp, crane, paperPlane, moonFace, origamiBird } from './characters.js';
import { worldCliff, worldHills, worldRoom, worldStation, worldRain, worldSpace, worldBoard, worldFlower, worldKaleido, worldTrainDoor, worldMoonSeat, stars, clouds, sea, rain, petals, bokeh, speedLines } from './backgrounds.js';
import { SHOT, camPush, drift, vHatch, glowText, radialBurst, glow, pop, easeOutBack, vignetteSoft, paperPanel } from './stage.js';
import { umbrella, train, paperBoat, lantern, puzzle, bigHeart, scaleProp, cloudStorm, mangaBurst, stickyNote, stickerLabel, speechBubble, tornPaper, tape, sparkBurst, noteCard } from './props.js';

// ---- A. title slam -------------------------------------------------------
SHOT(0.00, 1.02, 'flash', (ctx, lt, dur, t) => {
  const bgG = ctx.createLinearGradient(0, 0, 0, H);
  bgG.addColorStop(0, '#FFF3E0'); bgG.addColorStop(1, '#FFD9B6');
  ctx.fillStyle = bgG; ctx.fillRect(0, 0, W, H);
  radialBurst(ctx, W / 2, 520, t, { color: 'rgba(240,97,109,.09)', n: 26 });
  halftone(ctx, 0, 0, W, H, { step: 36, r: 4.6, color: 'rgba(240,97,109,.10)' });
  ctx.save(); ctx.globalAlpha = .5;
  inkShape(ctx, () => blobPath(ctx, W / 2, 460, 520 + Math.sin(t * 3) * 6, 250, .05, 26, 7), '#FFF6E7', { lw: 8 });
  ctx.restore();
  // stamp ring behind
  ctx.save(); ctx.translate(1480, 300); ctx.rotate(-.18);
  ctx.strokeStyle = 'rgba(240,97,109,.55)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(0, 0, 118, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 98, 0, TAU); ctx.stroke();
  txt(ctx, 'ORIGINAL', 0, -4, { size: 34, font: 'QingKe', fill: '#F0616D', ls: 1 });
  txt(ctx, 'ANIMATION', 0, 34, { size: 22, font: 'QingKe', fill: '#F0616D', ls: 1 });
  ctx.restore();
  const chars = ['《', '回', '信', '》'];
  const size = 236, ls = 10;
  ctx.save(); ctx.font = `${size}px QingKe`;
  const ws = chars.map(c => ctx.measureText(c).width);
  const total = ws.reduce((a, b) => a + b, 0) + ls * 3;
  ctx.restore();
  let x = W / 2 - total / 2;
  for (let i = 0; i < chars.length; i++) {
    const p = easeOutBack(clamp((lt - i * .06) / .42));
    const a = clamp((lt - i * .06) / .16);
    const yOff = (1 - p) * 260;
    const rr = (1 - p) * (i % 2 ? .4 : -.4);
    ctx.save(); ctx.globalAlpha = a;
    ctx.translate(x + ws[i] / 2, 400 + yOff); ctx.rotate(rr);
    const sc = .8 + .2 * p; ctx.scale(sc, sc);
    txt(ctx, chars[i], 0, 0, { size, font: 'QingKe', fill: '#FFF6E7', stroke: C.ink, lw: 22, shadow: { y: 16, blur: 0, color: 'rgba(240,97,109,.45)' } });
    ctx.restore();
    x += ws[i] + ls;
  }
  const subP = clamp((lt - .28) / .5);
  ctx.save(); ctx.globalAlpha = subP * .9;
  txt(ctx, 'A  P A P E R - L E T T E R   M U S I C   F I L M', W / 2, 570, { size: 30, font: 'QingKe', fill: C.ink, ls: 2 });
  ctx.restore();
  // flying planes + letters
  for (const [px, py, sc, rot] of [[300, 760, 150, -.2], [1600, 700, 120, .25], [1180, 850, 90, .1]]) {
    ctx.save(); ctx.translate(px + lt * 240, py - lt * 60); ctx.globalAlpha = .9;
    paperPlane(ctx, 0, 0, sc, t, rot); ctx.restore();
  }
  petals(ctx, t, 16, { color: '#FFC2CE', size: 9, fall: 60 });
  ctx.save(); ctx.globalAlpha = .6; ctx.translate(960, 940); stickyNote(ctx, '第 1 封', 0, 0, 150, -.08, '#FFD98F'); ctx.restore();
});

// ---- B. night title ------------------------------------------------------
SHOT(1.02, 2.20, 'whip', (ctx, lt, dur, t) => {
  worldCliff(ctx, t, { moonX: 960, moonY: 330, warm: .6 });
  const p = clamp(lt / .5);
  const s = .9 + .1 * easeOutBack(p);
  ctx.save(); ctx.globalAlpha = clamp(p * 1.4);
  ctx.translate(W / 2, 330); ctx.scale(s, s);
  glowText(ctx, '回 信', 0, 0, { size: 210, fill: '#FFF1CE', stroke: '#2A1B26', lw: 18, ls: 6 });
  txt(ctx, '原创动画 MV', 0, 150, { size: 40, font: 'Kuaile', fill: '#FFD98F', ls: 6 });
  ctx.restore();
  // silhouettes on cliff
  ctx.save(); ctx.globalAlpha = .92;
  girl(ctx, 500, 850, 250, { expr: 'smile', look: [.2, -.3], sway: Math.sin(t) * .5 });
  boy(ctx, 1410, 850, 260, { expr: 'smile', look: [-.2, -.3], sway: Math.sin(t + 1) * .5 });
  ctx.restore();
  paperPlane(ctx, 700 + lt * 300, 600 - lt * 30, 100, t, -.15);
  bokeh(ctx, t, 10, { seed: 9 });
});

// ---- C. girl on the cliff with letter ------------------------------------
SHOT(2.20, 3.32, 'zoom', (ctx, lt, dur, t) => {
  camPush(ctx, lt, dur, { z0: 1.03, z1: 1.12, x0: 0, x1: -30, y0: 0, y1: 6 });
  worldCliff(ctx, t, { moonX: 1500, moonY: 230, warm: .2 });
  for (let i = 0; i < 7; i++) {
    const x = 700 + i * 150 + Math.sin(t + i) * 20, y = 760 + (i % 3) * 60 + Math.cos(t * .8 + i) * 10;
    ctx.save(); ctx.globalAlpha = .55; ctx.translate(x, y); ctx.rotate(Math.sin(t + i) * .2);
    envelope(ctx, 0, 0, 34 + (i % 3) * 12); ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(224,70,92,.9)'; ctx.lineWidth = 5; ctx.setLineDash([14, 12]);
  ctx.beginPath(); ctx.moveTo(520, 760); ctx.bezierCurveTo(820, 700, 1200, 690, 1900, 640); ctx.stroke(); ctx.restore();
  girl(ctx, 430, 800, 440, { expr: 'sad', look: [.35, -.05], pose: 'hold', letter: true, sway: Math.sin(t * 1.6) * .8, bob: Math.sin(t * 2) * 3 });
  petals(ctx, t, 16, { color: '#FFC2CE', size: 10, fall: 40, drift: 30 });
  bokeh(ctx, t, 6, { seed: 14, color: 'rgba(255,220,170,' });
});

// ---- D. boy on a paper boat ----------------------------------------------
SHOT(3.32, 4.28, 'page', (ctx, lt, dur, t) => {
  drift(ctx, lt, { z: 1.06, x: 20 });
  worldCliff(ctx, t, { moonX: 380, moonY: 250, warm: .1 });
  sea(ctx, t, { y: 760, palette: ['#33254A', '#402C52', '#503560'], amp: 18 });
  const bob = Math.sin(t * 1.8) * 10;
  paperBoat(ctx, 1230, 846 + bob, 300, .04, 0);
  boy(ctx, 1230, 830 + bob, 270, { expr: 'sad', look: [-.4, -.1], pose: 'hold', sway: Math.sin(t) * .6 });
  lantern(ctx, 1360, 700 + bob, 52, t);
  for (let i = 0; i < 6; i++) {
    const x = 780 + i * 120 + Math.sin(t * .7 + i) * 16, y = 800 + (i % 3) * 40;
    ctx.save(); ctx.globalAlpha = .4; ctx.translate(x, y); ctx.rotate(Math.sin(t + i) * .3);
    envelope(ctx, 0, 0, 28 + (i % 2) * 10); ctx.restore();
  }
  petals(ctx, t, 12, { color: '#FFD9E2', size: 8, fall: 30 });
  bokeh(ctx, t, 6, { seed: 4 });
});

// ---- E. clock macro ------------------------------------------------------
SHOT(4.28, 4.96, 'whip', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A2A3E'); g.addColorStop(1, '#8C4A5A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-.05);
  radialBurst(ctx, 0, 0, t, { color: 'rgba(255,210,150,.10)', n: 34, rot: .2 });
  ctx.restore();
  camPush(ctx, lt, dur, { z0: 1.12, z1: 1.0, rot: -.03 });
  ctx.save(); ctx.translate(960, 520); ctx.rotate(-.05);
  ctx.save(); ctx.shadowColor = 'rgba(255,220,160,.55)'; ctx.shadowBlur = 60;
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 310, 0, TAU); }, '#FFF4DE', { lw: 16 });
  ctx.restore();
  ctx.strokeStyle = 'rgba(58,38,48,.4)'; ctx.lineWidth = 4;
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * TAU, r1 = i % 5 ? 276 : 256;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * 292, Math.sin(a) * 292); ctx.stroke();
  }
  for (const [n, a] of [['12', -Math.PI / 2], ['3', 0], ['6', Math.PI / 2], ['9', Math.PI]]) {
    txt(ctx, n, Math.cos(a) * 218, Math.sin(a) * 218, { size: 54, font: 'QingKe', fill: C.ink });
  }
  const a1 = t * 10, a2 = t * 1.2;
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a2) * 140, Math.sin(a2) * 140); ctx.stroke();
  ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a1) * 220, Math.sin(a1) * 220); ctx.stroke();
  ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 4; i++) {
    const a = t * 1.6 + i / 4 * TAU, r = 470;
    ctx.save(); ctx.translate(960 + Math.cos(a) * r, 520 + Math.sin(a) * r * .7); ctx.rotate(a);
    inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); }, '#FFF4DE', { lw: 5 });
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * 5 + i) * 26, Math.sin(t * 5 + i) * 26); ctx.stroke();
    ctx.restore();
  }
  txt(ctx, '滴 答', 250, 880, { size: 72, font: 'Kuaile', fill: '#FFF4DE', stroke: C.ink, lw: 10, ls: 12, rot: -.05 });
  speedLines(ctx, t, { cx: 960, cy: 520, n: 22, color: 'rgba(255,246,231,.18)', r0: 340 });
});

// ---- F. phone: typing ----------------------------------------------------
SHOT(4.96, 5.66, 'slices', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#F3C79E'); g.addColorStop(1, '#C98C63'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = .22; ctx.strokeStyle = '#6A3F2E'; ctx.lineWidth = 4;
  for (let y = 0; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + 8); ctx.stroke(); }
  ctx.restore();
  radialGlow(ctx, 1600, 120, 700, 'rgba(255,230,170,.55)', 0);
  ctx.save(); ctx.translate(1500, 880); ctx.rotate(.1);
  inkShape(ctx, () => rrect(ctx, -80, -60, 160, 120, 20), '#FFF6E7', { lw: 7 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -52, 74, 18, 0, 0, TAU); }, '#8C5A3E', { lw: 5 });
  ctx.strokeStyle = 'rgba(255,246,231,.45)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 18, -80 - i * 8); ctx.bezierCurveTo(-46, -140 - i * 10, 30, -150, 0, -210 - i * 14); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-.05);
  inkShape(ctx, () => rrect(ctx, -250, -430, 500, 860, 54), '#2A2233', { lw: 10, shadow: { y: 30, blur: 40 } });
  inkShape(ctx, () => rrect(ctx, -228, -400, 456, 800, 38), '#FFF6E7', { lw: 4 });
  ctx.save(); ctx.translate(0, -360); txt(ctx, '9:41', -170, 0, { size: 26, font: 'QingKe', fill: C.ink }); ctx.restore();
  txt(ctx, '阿澈', 0, -300, { size: 40, font: 'Kuaile', fill: C.ink });
  ctx.save(); ctx.translate(-110, -200);
  inkShape(ctx, () => rrect(ctx, -150, -52, 300, 104, 30), '#8EDCC3', { lw: 5 });
  txt(ctx, '在吗？', 0, 0, { size: 44, font: 'Kuaile', fill: C.ink });
  ctx.restore();
  ctx.save(); ctx.translate(120, -60);
  inkShape(ctx, () => rrect(ctx, -170, -60, 340, 120, 30), '#FFE3E8', { lw: 5 });
  for (let i = 0; i < 3; i++) {
    const a = .35 + .65 * (.5 + .5 * Math.sin(t * 8 - i * .9));
    ctx.fillStyle = `rgba(58,38,48,${a})`;
    ctx.beginPath(); ctx.arc(-54 + i * 54, 0, 14, 0, TAU); ctx.fill();
  }
  ctx.restore();
  txt(ctx, '对方正在输入…', 0, 90, { size: 34, font: 'Kuaile', fill: '#8C6A72' });
  ctx.save(); ctx.translate(0, 260); ctx.rotate(.04);
  inkShape(ctx, () => rrect(ctx, -120, -80, 240, 190, 6), '#FFF8E9', { lw: 5 });
  inkShape(ctx, () => rrect(ctx, -108, -68, 216, 130, 3), '#F6C7B8', { lw: 3 });
  ctx.save(); ctx.translate(-40, 60); ctx.scale(.32, .32); girl(ctx, 0, 0, 260, { expr: 'smile' }); ctx.restore();
  ctx.save(); ctx.translate(50, 55); ctx.scale(.32, .32); boy(ctx, 0, 0, 260, { expr: 'smile' }); ctx.restore();
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(280, 230); noteCard(ctx, '要不要问？', 0, 0, -.08, { size: 42, maxW: 200 }); ctx.restore();
  bokeh(ctx, t, 8, { seed: 5 });
});

// ---- G. letters on the floor --------------------------------------------
SHOT(5.66, 6.40, 'iris', (ctx, lt, dur, t) => {
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(.02 + Math.sin(t * .3) * .01); ctx.scale(1.06, 1.06); ctx.translate(-W / 2, -H / 2);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#E0AE83'); g.addColorStop(1, '#B77A54'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
  ctx.save(); ctx.globalAlpha = .25; ctx.strokeStyle = '#7A4A32'; ctx.lineWidth = 5;
  for (let y = -100; y < H + 100; y += 120) { ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(W + 100, y + 12); ctx.stroke(); }
  for (let x = 0; x < W; x += 260) { ctx.beginPath(); ctx.moveTo(x, -100); ctx.lineTo(x + 30, H + 100); ctx.stroke(); }
  ctx.restore();
  // scattered letters
  const r = mulberry(31);
  for (let i = 0; i < 14; i++) {
    const x = 150 + r() * 1600, y = 200 + r() * 700;
    ctx.save(); ctx.translate(x, y); ctx.rotate((r() - .5) * 1.2); ctx.globalAlpha = .95;
    envelope(ctx, 0, 0, 120 + r() * 60); ctx.restore();
  }
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(300 + i * 320, 320 + (i % 3) * 200); ctx.rotate((i % 2 ? 1 : -1) * .2); stamp(ctx, 0, 0, 110); ctx.restore(); }
  // red string web
  ctx.save(); ctx.strokeStyle = 'rgba(224,70,92,.9)'; ctx.lineWidth = 4;
  const pts = [[260, 300], [700, 520], [1300, 280], [1650, 640], [900, 800], [420, 720]];
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke(); ctx.restore();
  // she sits in the middle
  girl(ctx, 960, 860, 420, { expr: 'sad', look: [0, -.5], sit: true, sway: Math.sin(t * 1.4) * .4, bob: Math.sin(t * 2) * 2 });
  ctx.restore();
  bokeh(ctx, t, 10, { seed: 8, color: 'rgba(255,235,200,' });
});

// ---- H. speech bubble door ----------------------------------------------
SHOT(6.40, 7.22, 'page', (ctx, lt, dur, t) => {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#241C3E'); bg.addColorStop(.65, '#5E3A60'); bg.addColorStop(1, '#B06A6E');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  stars(ctx, t, 90, 18, [0, 0, W, H * .7]);
  radialGlow(ctx, 1120, 620, 620, 'rgba(255,214,150,.45)', 0);
  const open = easeOut(clamp(lt / .55));
  const cx = 1120, top = 300, ew = 760, eh = 500;
  ctx.save(); ctx.translate(cx, top);
  const ig = ctx.createLinearGradient(0, 0, 0, eh);
  ig.addColorStop(0, '#FFE7B0'); ig.addColorStop(1, '#F0A070');
  ctx.fillStyle = ig; ctx.fillRect(-ew / 2 + 16, 0, ew - 32, eh - 26);
  ctx.save(); ctx.beginPath(); ctx.rect(-ew / 2 + 16, 0, ew - 32, eh - 26); ctx.clip();
  boy(ctx, 0, eh - 26, 330, { expr: 'smile', look: [-.4, 0], sway: Math.sin(t) * .3 });
  ctx.restore();
  inkShape(ctx, () => rrect(ctx, -ew / 2 - 24, -14, 50, eh + 28, 10), '#FFF6E4', { lw: 7 });
  inkShape(ctx, () => rrect(ctx, ew / 2 - 26, -14, 50, eh + 28, 10), '#FFF6E4', { lw: 7 });
  inkShape(ctx, () => rrect(ctx, -ew / 2 - 24, eh - 40, ew + 48, 76, 12), '#F3DFC2', { lw: 8, shadow: { y: 16, blur: 24 } });
  // opened lid: triangle standing up behind the frame
  const lift = easeOutBack(open) * eh * .52;
  ctx.save();
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-ew / 2 - 18, -2); ctx.lineTo(ew / 2 + 18, -2);
    ctx.lineTo(0, -6 - lift); ctx.closePath();
  }, '#FFF6E4', { lw: 8, shadow: { y: 10, blur: 20, color: 'rgba(58,38,48,.35)' } });
  // inner lid tint
  ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#F2D7AE';
  ctx.beginPath(); ctx.moveTo(-ew / 2 - 6, -14); ctx.lineTo(ew / 2 + 6, -14); ctx.lineTo(0, -6 - lift * .94); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
  // address on the bottom bar
  ctx.save(); ctx.globalAlpha = .65;
  txt(ctx, 'T O :  你', 0, eh + 2, { size: 30, font: 'QingKe', fill: '#8C6A5A', ls: 4 });
  ctx.restore();
  // stamp on frame
  ctx.save(); ctx.translate(ew / 2 - 105, 90); ctx.rotate(.08); ctx.scale(.55, .55);
  stamp(ctx, 0, 0, 160); ctx.restore();
  ctx.save(); ctx.translate(0, 24); ctx.globalAlpha = open < .5 ? 1 : 1 - (open - .5) * 2;
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 42, 0, TAU); }, C.coral, { lw: 5 });
  inkShape(ctx, () => heartPath(ctx, 0, 0, 20), '#FFF6E4', { lw: 0 });
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(cx, top + eh * .55);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * .13;
    ctx.save(); ctx.rotate(a); const lg = ctx.createLinearGradient(0, 0, 900, 0);
    lg.addColorStop(0, 'rgba(255,225,150,.30)'); lg.addColorStop(1, 'rgba(255,225,150,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(900, -50); ctx.lineTo(900, 50); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  girl(ctx, 480 + lt * 80, 1000, 430, { expr: 'shock', look: [.5, -.2], pose: 'reach', sway: Math.sin(t * 2) * .6, bob: Math.abs(Math.sin(t * 4)) * -6 });
  for (let i = 0; i < 9; i++) {
    const ph = (t * .35 + i / 9) % 1;
    const x = 1120 + Math.sin(i * 2.1 + t) * (260 + ph * 200), y = 760 - ph * 520;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .8; ctx.translate(x, y); ctx.rotate(Math.sin(t + i) * .5);
    envelope(ctx, 0, 0, 30 + (i % 3) * 10); ctx.restore();
  }
  petals(ctx, t, 18, { color: '#FFD9A0', size: 9, fall: 50 });
  bokeh(ctx, t, 8, { seed: 7 });
});

// ---- I. close-up sing ----------------------------------------------------
SHOT(7.22, 8.02, 'zoom', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3B2A44'); g.addColorStop(.55, '#8A4A5E'); g.addColorStop(1, '#FFB38A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialGlow(ctx, 1500, 300, 720, 'rgba(255,230,170,.55)', 0);
  bokeh(ctx, t, 10, { seed: 22, color: 'rgba(255,225,190,' });
  camPush(ctx, lt, dur, { z0: 1.0, z1: 1.05, x0: 0, x1: 8 });
  const sing = .2 + .55 * Math.abs(Math.sin(t * 6.4));
  girl(ctx, 960, 1240, 940, { expr: sing > .35 ? 'sing' : 'smile', sing, look: [0, -.15], sway: Math.sin(t * 1.2) * .5, rot: -.02 });
  ctx.save(); ctx.strokeStyle = 'rgba(111,211,184,.85)'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(240, -20); ctx.bezierCurveTo(300, 240 + Math.sin(t * 2) * 30, 210, 460, 280, 700); ctx.stroke();
  ctx.restore();
  sparkBurst(ctx, 1500, 780, 60, 8, t, 'rgba(255,240,210,.8)');
});

// ---- J. storm cloud / overthinking -------------------------------------
SHOT(8.02, 8.76, 'stamp', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFE7D1'); g.addColorStop(1, '#FFB9B0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialBurst(ctx, 960, 420, t, { color: 'rgba(240,97,109,.09)', n: 24 });
  clouds(ctx, t, { y: 210, n: 4, color: 'rgba(255,250,240,.75)', alpha: .7, drift: 10, seed: 6 });
  girl(ctx, 900, 1010, 560, { expr: 'pout', pose: 'shy', look: [.2, -.3], sway: Math.sin(t) * .4, bob: Math.sin(t * 2) * 2 });
  cloudStorm(ctx, 960, 240 + Math.sin(t * 1.5) * 5, 128, t);
  for (let i = 0; i < 6; i++) {
    const a = t * .7 + i * 1.1;
    const x = 960 + Math.cos(a) * (420 + i * 30), y = 520 + Math.sin(a * 1.3) * 160;
    txt(ctx, '?', x, y, { size: 48 + (i % 3) * 16, font: 'QingKe', fill: 'rgba(255,246,231,.9)', stroke: C.ink, lw: 6, rot: Math.sin(a) * .4 });
  }
  ctx.save(); ctx.translate(250, 360); noteCard(ctx, '他又已读不回…', 0, 0, -.05, { size: 38, maxW: 250 }); ctx.restore();
  ctx.save(); ctx.translate(1650, 620); noteCard(ctx, '是不是不喜欢我了', 0, 0, .04, { size: 36, maxW: 260, color: '#FFC2CE' }); ctx.restore();
  petals(ctx, t, 10, { color: '#FFF3DC', size: 7, fall: 20 });
});

// ---- K. detective board -------------------------------------------------
SHOT(8.76, 9.56, 'whip', (ctx, lt, dur, t) => {
  drift(ctx, lt, { z: 1.05, x: -15 });
  worldBoard(ctx, t);
  girl(ctx, 1470, 940, 400, { expr: 'angry', pose: 'point', look: [-.5, -.2], flip: true, sway: Math.sin(t * 1.4) * .3 });
  ctx.save(); ctx.strokeStyle = '#E1465C'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(1380, 740); ctx.quadraticCurveTo(1250, 640, 1160, 570); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(600, 860); ctx.rotate(-.18);
  noteCard(ctx, '都在骗我？', 0, 0, 0, { size: 38, maxW: 200 });
  ctx.restore();
  ctx.save(); ctx.translate(400, 300); ctx.rotate(.06);
  noteCard(ctx, '时间线', 0, 0, 0, { size: 42, maxW: 170, color: '#FFD98F' });
  ctx.restore();
});

// ---- L. eye macro -------------------------------------------------------
SHOT(9.56, 10.36, 'blinds', (ctx, lt, dur, t) => {
  const g = ctx.createRadialGradient(960, 520, 60, 960, 520, 900);
  g.addColorStop(0, '#F7C6AC'); g.addColorStop(.7, '#C98376'); g.addColorStop(1, '#5A3A48');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(960, 520); ctx.rotate(-.05 + Math.sin(t * .8) * .01);
  // eye white
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-470, 20);
    ctx.quadraticCurveTo(0, -260, 470, 20);
    ctx.quadraticCurveTo(0, 300, -470, 20); ctx.closePath();
  }, '#FFF8EE', { lw: 10 });
  // iris
  const R = 175;
  ctx.save(); ctx.beginPath(); ctx.arc(50, 30, R, 0, TAU); ctx.clip();
  const ig = ctx.createRadialGradient(50, 30, 20, 50, 30, R);
  ig.addColorStop(0, '#4A3B5E'); ig.addColorStop(.55, '#2E2340'); ig.addColorStop(1, '#1B1424');
  ctx.fillStyle = ig; ctx.fillRect(-200, -200, 600, 600);
  // spiral
  ctx.strokeStyle = 'rgba(255,220,180,.35)'; ctx.lineWidth = 5;
  ctx.beginPath();
  for (let i = 0; i < 260; i++) {
    const a = i * .16 + t * 1.6, r = i * .72;
    const x = 50 + Math.cos(a) * r, y = 30 + Math.sin(a) * r;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke();
  // boy reflection
  ctx.save(); ctx.globalAlpha = .5; ctx.translate(20, 90); ctx.scale(.22, .22);
  boy(ctx, 0, 0, 420, { expr: 'smile', look: [0, 0] });
  ctx.restore();
  // moon glint
  ctx.save(); ctx.globalAlpha = .75; ctx.fillStyle = '#FFE6B8';
  ctx.beginPath(); ctx.arc(-40, -60, 26, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore();
  ctx.fillStyle = '#1A1018'; ctx.beginPath(); ctx.arc(50, 30, 58, 0, TAU); ctx.fill();
  // highlights
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-16, -30, 40, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(120, 80, 16, 0, TAU); ctx.fill();
  // lashes
  ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-470, 20); ctx.quadraticCurveTo(0, -270, 470, 20); ctx.stroke();
  for (let i = -3; i <= 3; i++) {
    const x = i * 120, y = 20 - Math.cos(i / 3.4 * Math.PI / 2) * 220;
    ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + i * 14, y - 60); ctx.stroke();
  }
  // tear
  ctx.fillStyle = 'rgba(180,225,245,.9)';
  ctx.beginPath(); ctx.ellipse(300, 170, 26, 40, .2, 0, TAU); ctx.fill();
  ctx.restore();
  txt(ctx, '疑', 1450, 830, { size: 300, font: 'MaShan', fill: 'rgba(255,246,231,.14)', rot: -.16 });
});

// ---- M. puzzle pieces ---------------------------------------------------
SHOT(10.36, 11.16, 'slices', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#F7D9C4'); g.addColorStop(.5, '#FFF0DC'); g.addColorStop(1, '#D7E8DA');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  halftone(ctx, 0, 0, W, H, { step: 30, r: 4, color: 'rgba(58,38,48,.06)' });
  ctx.save(); ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(58,38,48,.3)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(W / 2, 80); ctx.lineTo(W / 2, H - 80); ctx.stroke(); ctx.restore();
  const wob = Math.sin(t * 2) * 10;
  ctx.save(); ctx.translate(640 + wob, 540); ctx.rotate(-.12);
  puzzle(ctx, 0, 0, 380, 0, '#F0616D', 1, { up: true, text: '她' });
  ctx.restore();
  ctx.save(); ctx.translate(1290 - wob, 560); ctx.rotate(.1);
  puzzle(ctx, 0, 0, 380, 0, '#8EDCC3', 2, { up: false, text: '他' });
  ctx.restore();
  ctx.save(); ctx.translate(965, 560); txt(ctx, '?', 0, 0, { size: 120, font: 'QingKe', fill: 'rgba(58,38,48,.35)' }); ctx.restore();
  txt(ctx, '不 合 拍', 960, 900, { size: 52, font: 'Kuaile', fill: 'rgba(58,38,48,.6)', ls: 12 });
});

// ---- N. snap! -----------------------------------------------------------
SHOT(11.16, 12.05, 'flash', (ctx, lt, dur, t) => {
  const g = ctx.createRadialGradient(960, 540, 50, 960, 540, 1200);
  g.addColorStop(0, '#FFF6E0'); g.addColorStop(1, '#FFC9B2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const q = easeOutBack(clamp(lt / .35));
  ctx.save(); ctx.translate(960, 540); ctx.scale(1 + .12 * Math.sin(t * 20) * (1 - lt / dur), 1 + .12 * Math.sin(t * 20) * (1 - lt / dur));
  ctx.save(); ctx.translate(-190, 0); ctx.rotate(-.05);
  puzzle(ctx, 0, 0, 420, 0, '#F0616D', 1, { up: true });
  ctx.restore();
  ctx.save(); ctx.translate(190, 0); ctx.rotate(.05);
  puzzle(ctx, 0, 0, 420, 0, '#8EDCC3', 2, { up: false });
  ctx.restore();
  ctx.restore();
  sparkBurst(ctx, 960, 540, 300 * q + 60, 14, t);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU, r = 260 + lt * 300;
    ctx.save(); ctx.translate(960 + Math.cos(a) * r, 540 + Math.sin(a) * r); ctx.rotate(a + t);
    inkShape(ctx, () => heartPath(ctx, 0, 0, 26), i % 2 ? C.coral : '#FFF6E7', { lw: 4 }); ctx.restore();
  }
  ctx.save(); ctx.translate(960, 280); ctx.rotate(-.06);
  stickerLabel(ctx, '咔嗒！', 0, 0, 0, { size: 92, bg: '#FFE08A' });
  ctx.restore();
  
});

// ---- O. split screen ----------------------------------------------------
SHOT(12.05, 12.86, 'split', (ctx, lt, dur, t) => {
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * .54, 0); ctx.lineTo(W * .46, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip();
  skyGrad(ctx, '#FFD9BE', '#E79C86');
  radialGlow(ctx, 420, 400, 500, 'rgba(255,246,220,.65)', 0);
  girl(ctx, 480, 980, 560, { expr: 'sad', pose: 'hold', look: [0, .1], sway: Math.sin(t * 1.5) * .4 });
  ctx.save(); ctx.translate(480, 690); ctx.scale(.72, .72);
  const glass = ctx.createLinearGradient(-100, -100, 100, 100);
  glass.addColorStop(0, 'rgba(225,247,255,.95)'); glass.addColorStop(1, 'rgba(150,200,230,.65)');
  inkShape(ctx, () => heartPath(ctx, 0, 0, 100), glass, { lw: 6 });
  ctx.strokeStyle = 'rgba(58,38,48,.4)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(-8, 8); ctx.lineTo(-34, 42); ctx.moveTo(-8, 8); ctx.lineTo(34, -16); ctx.stroke();
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(W * .54, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W * .46, H); ctx.closePath(); ctx.clip();
  skyGrad(ctx, '#9FC8E8', '#D7E8F4');
  clouds(ctx, t, { y: 300, n: 4, color: '#FFFDF6', alpha: .9, drift: 20, seed: 12 });
  boy(ctx, 1300, 1000, 540, { expr: 'happy', pose: 'reach', look: [.3, -.5], sway: Math.sin(t) * .5 });
  ctx.save(); ctx.translate(1530, 370); ctx.rotate(.1); ctx.scale(1 + Math.sin(t * 2) * .03, 1 + Math.sin(t * 2) * .03);
  ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(80, 0); ctx.lineTo(0, 90); ctx.lineTo(-80, 0); ctx.closePath();
  ctx.fillStyle = '#F0616D'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 90); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(58,38,48,.6)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1440, 700); ctx.quadraticCurveTo(1460, 540, 1530, 460); ctx.stroke(); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(.1);
  ctx.fillStyle = 'rgba(255,243,220,.92)'; ctx.fillRect(-26, -H, 52, H * 2);
  ctx.globalAlpha = .3; ctx.strokeStyle = '#8C6A3A'; ctx.lineWidth = 2;
  for (let y = -H; y < H; y += 14) { ctx.beginPath(); ctx.moveTo(-26, y); ctx.lineTo(26, y); ctx.stroke(); }
  ctx.restore();
  txt(ctx, '她', 300, 160, { size: 60, font: 'QingKe', fill: 'rgba(58,38,48,.5)' });
  txt(ctx, '他', 1620, 160, { size: 60, font: 'QingKe', fill: 'rgba(58,38,48,.5)' });
});

// ---- P. halves merge ---------------------------------------------------
SHOT(12.86, 13.62, 'liquid', (ctx, lt, dur, t) => {
  const g = ctx.createRadialGradient(960, 520, 100, 960, 520, 1100);
  g.addColorStop(0, '#FFEFE0'); g.addColorStop(1, '#E9A9C0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialBurst(ctx, 960, 520, t, { color: 'rgba(255,246,231,.16)', n: 30 });
  const p = easeOutBack(clamp(lt / .8));
  ctx.save(); ctx.translate(960, 540); ctx.rotate(Math.sin(t) * .02); ctx.scale(.7 + .3 * p, .7 + .3 * p);
  bigHeart(ctx, 0, 0, 300, t, { color: '#F0616D' });
  // seam
  ctx.save(); ctx.beginPath(); heartPath(ctx, 0, 0, 300); ctx.clip();
  ctx.globalAlpha = .55; ctx.fillStyle = '#8EDCC3';
  ctx.beginPath(); ctx.moveTo(30, -320); ctx.bezierCurveTo(140, -80, -80, 80, 40, 320); ctx.lineTo(320, 320); ctx.lineTo(320, -320); ctx.closePath(); ctx.fill();
  ctx.restore();
  sparkBurst(ctx, 0, 0, 330, 16, t);
  ctx.restore();
  petals(ctx, t, 26, { color: '#FFC2CE', size: 13, fall: 60 });
  txt(ctx, '♡', 960, 900, { size: 70, font: 'Kuaile', fill: 'rgba(255,246,231,.9)' });
});

// ---- Q. bubbles clash --------------------------------------------------
SHOT(13.62, 14.38, 'shutters', (ctx, lt, dur, t) => {
  skyGrad(ctx, '#3A2440', '#6B3A5A');
  radialBurst(ctx, 960, 500, t, { color: 'rgba(255,200,160,.06)', n: 26 });
  const shakeX = Math.sin(t * 40) * 6 * (lt < .5 ? 1 : 0);
  ctx.save(); ctx.translate(shakeX, 0);
  const close = clamp(lt / .55);
  const dx = 120 * (1 - close);
  ctx.save(); ctx.translate(700 - dx, 470 + Math.sin(t * 3) * 8); ctx.rotate(-.1);
  inkShape(ctx, () => speechBubble(ctx, 0, 0, 560, 340, [-1, 1]), '#F0616D', { lw: 9, shadow: { y: 20, blur: 30 } });
  txt(ctx, '你根本不懂我', 0, 0, { size: 56, font: 'Kuaile', fill: '#FFF6E7' });
  ctx.restore();
  ctx.save(); ctx.translate(1230 + dx, 520 - Math.sin(t * 3) * 8); ctx.rotate(.08);
  inkShape(ctx, () => speechBubble(ctx, 0, 0, 560, 340, [1, 1]), '#8EDCC3', { lw: 9, shadow: { y: 20, blur: 30 } });
  txt(ctx, '我只是没说', 0, 0, { size: 56, font: 'Kuaile', fill: '#2A1B26' });
  ctx.restore();
  if (close > .45) {
    ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(1020, 320);
    for (let i = 0; i < 8; i++) ctx.lineTo(1020 + (i % 2 ? 34 : -34), 320 + i * 26);
    ctx.stroke();
  }
  ctx.restore();
  if (lt > dur * .68) {
    const p = clamp((lt - dur * .68) / (dur * .32));
    ctx.save(); ctx.globalAlpha = p; ctx.translate(960, 520); ctx.scale(.5 + p * .5, .5 + p * .5);
    bigHeart(ctx, 0, 0, 150, t); ctx.restore();
  }
});

// ---- R. running through the hills --------------------------------------
SHOT(14.38, 15.16, 'whip', (ctx, lt, dur, t) => {
  const xoff = lt * 260;
  ctx.save(); ctx.translate(-xoff * .25, 0);
  worldHills(ctx, t, { sunY: 300, palette: ['#FFD09A', '#F3AC82', '#D68073'] });
  ctx.restore();
  const rx = 420 + lt * 760;
  girl(ctx, rx, 950, 360, { expr: 'sad', pose: 'run', look: [.4, 0], rot: .1, sway: Math.sin(t * 6) * .5, bob: -Math.abs(Math.sin(t * 10)) * 14, legL: .4, legR: -.4 });
  // dust puffs
  for (let i = 0; i < 5; i++) {
    const px = rx - 120 - i * 60 - (lt * 200 % 60), py = 960;
    ctx.save(); ctx.globalAlpha = .35 - i * .05; ctx.fillStyle = '#FFF3DC';
    ctx.beginPath(); ctx.arc(px, py, 22 + i * 8, 0, TAU); ctx.fill(); ctx.restore();
  }
  speedLines(ctx, t, { cx: rx, cy: 800, n: 26, color: 'rgba(255,246,231,.35)', r0: 220 });
  petals(ctx, t, 30, { color: '#FFC2CE', size: 11, fall: 80, drift: -80 });
});

// ---- S. train departs --------------------------------------------------
SHOT(15.16, 15.92, 'zoom', (ctx, lt, dur, t) => {
  worldStation(ctx, t, { dusk: true });
  const tx = 1560 + lt * 420;
  train(ctx, tx, 700, 700, t, 0);
  girl(ctx, 380 + lt * 120, 1000, 360, { expr: 'shock', pose: 'reach', look: [.5, -.1], rot: .06, bob: -Math.abs(Math.sin(t * 9)) * 10, legL: .3, legR: -.3 });
  speedLines(ctx, t, { cx: 900, cy: 700, n: 20, color: 'rgba(255,255,255,.22)', r0: 300 });
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.translate(300 + i * 150 + Math.sin(t * 2 + i) * 30, 560 + (i * 71 % 300)); ctx.rotate(t * 3 + i);
    ctx.fillStyle = '#FFF3DC'; ctx.fillRect(-26, -16, 52, 32); ctx.fillStyle = C.coral; ctx.fillRect(-26, -16, 8, 32); ctx.restore();
  }
});

// ---- T. reunion at platform -------------------------------------------
SHOT(15.92, 16.72, 'tear', (ctx, lt, dur, t) => {
  camPush(ctx, lt, dur, { z0: 1.04, z1: 1.0 });
  worldStation(ctx, t, { dusk: true });
  train(ctx, 1780, 700, 700, t);
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.globalAlpha = .22; ctx.fillStyle = '#FFF6E7';
    ctx.beginPath(); ctx.arc(1300 + Math.sin(t + i) * 40, 640 - i * 40 - (t * 30 % 60), 50 + i * 14, 0, TAU); ctx.fill(); ctx.restore();
  }
  boy(ctx, 720, 1000, 470, { expr: 'smile', look: [.5, 0], pose: 'stand', sway: Math.sin(t) * .3 });
  const gx = 1400 - lt * 300;
  girl(ctx, gx, 1000, 450, { expr: 'cry', pose: 'run', look: [-.4, 0], bob: -Math.abs(Math.sin(t * 8)) * 12, legL: .3, legR: -.3, rot: .06 });
  bokeh(ctx, t, 12, { seed: 31, color: 'rgba(255,220,170,' });
});

// ---- U. rain / umbrella ------------------------------------------------
SHOT(16.72, 17.52, 'ripple', (ctx, lt, dur, t) => {
  camPush(ctx, lt, dur, { z0: 1.05, z1: 1.0 });
  worldRain(ctx, t);
  // she clutches a newspaper, getting wet
  girl(ctx, 730, 1010, 450, { expr: 'sad', look: [.3, -.2], pose: 'hold', sway: Math.sin(t) * .3 });
  ctx.save(); ctx.translate(775, 845); ctx.rotate(-.14);
  inkShape(ctx, () => rrect(ctx, -84, -52, 168, 104, 4), '#E8E2D4', { lw: 6, shadow: { y: 8, blur: 10 } });
  ctx.strokeStyle = 'rgba(58,38,48,.45)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-66, -30 + i * 18); ctx.lineTo(66, -30 + i * 18); ctx.stroke(); }
  ctx.fillStyle = 'rgba(240,97,109,.5)'; ctx.fillRect(-66, -44, 46, 10);
  ctx.restore();
  // he arrives with an umbrella
  const hx = 1280 + Math.sin(t * 1.2) * 4;
  umbrella(ctx, hx + 40, 470, 380, .06, '#F0616D');
  boy(ctx, hx, 1010, 470, { expr: 'smile', look: [-.5, 0], pose: 'umbrella', sway: Math.sin(t) * .3 });
  rain(ctx, t, 140, { alpha: .28 });
  for (let i = 0; i < 3; i++) {
    const p = (t * .7 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = (1 - p) * .4; ctx.strokeStyle = '#CFE6F2'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(1010, 1030, 40 + p * 120, 10 + p * 26, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
});

// ---- V. rain becomes petals -------------------------------------------
SHOT(17.52, 18.32, 'iris', (ctx, lt, dur, t) => {
  camPush(ctx, lt, dur, { z0: 1.06, z1: 1.0 });
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2B2440'); g.addColorStop(1, '#6B4158'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialGlow(ctx, 960, 500, 700, 'rgba(255,200,150,.35)', 0);
  // umbrella above them
  umbrella(ctx, 960, 420, 620, 0, '#F0616D');
  girl(ctx, 830, 980, 470, { expr: 'shock', look: [.2, -.5], sway: Math.sin(t) * .4 });
  boy(ctx, 1120, 980, 480, { expr: 'smile', look: [-.3, -.2], sway: Math.sin(t + 1) * .4 });
  // rain fading into petals
  const mix = clamp(lt / 1.2);
  ctx.save(); ctx.globalAlpha = (1 - mix) * .35; rain(ctx, t, 90, { alpha: 1, speed: 900 }); ctx.restore();
  petals(ctx, t, Math.round(10 + mix * 40), { color: '#FFC2CE', size: 12, fall: 70, drift: 30 });
  bokeh(ctx, t, 14, { seed: 17, color: 'rgba(255,225,190,' });
});

// ---- W. hug ------------------------------------------------------------
SHOT(18.32, 19.12, 'heart', (ctx, lt, dur, t) => {
  const g = ctx.createRadialGradient(960, 560, 100, 960, 560, 1100);
  g.addColorStop(0, '#FFEEDC'); g.addColorStop(.55, '#FFC9A8'); g.addColorStop(1, '#D9807A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  camPush(ctx, lt, dur, { z0: 1.03, z1: 1.11 });
  bokeh(ctx, t, 18, { seed: 25, color: 'rgba(255,240,210,' });
  // hug: boy facing left, girl facing right, arms around
  boy(ctx, 1120, 1010, 640, { expr: 'closed', flip: true, pose: 'hug', sway: Math.sin(t) * .3 });
  girl(ctx, 830, 1010, 620, { expr: 'closed', pose: 'hug', sway: Math.sin(t + .5) * .3 });
  // hearts rising
  for (let i = 0; i < 9; i++) {
    const ph = (t * .4 + i / 9) % 1;
    const x = 960 + Math.sin(i * 2.3) * 340, y = 700 - ph * 520;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .9; ctx.translate(x, y); ctx.rotate(Math.sin(i + t) * .2);
    inkShape(ctx, () => heartPath(ctx, 0, 0, 16 + (i % 3) * 8), i % 2 ? '#F0616D' : '#FFF3DC', { lw: 3 }); ctx.restore();
  }
  glow(ctx, 960, 620, 380, 'rgba(255,240,200,.45)');
});

// ---- X. flower field ---------------------------------------------------
SHOT(19.12, 19.92, 'halftone', (ctx, lt, dur, t) => {
  drift(ctx, lt, { z: 1.05, x: 10 });
  worldFlower(ctx, t);
  const gx = 820, bx = 1060;
  girl(ctx, gx, 1000, 400, { expr: 'happy', look: [.5, 0], sway: Math.sin(t) * .4, pose: 'stand', armR: [100, -200] });
  boy(ctx, bx, 1000, 410, { expr: 'smile', look: [-.5, 0], sway: Math.sin(t + 1) * .4, armL: [-100, -200] });
  // linked hands
  ctx.save(); ctx.translate(940, 802); ctx.rotate(-.05);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); }, '#FFE2CA', { lw: 6 });
  ctx.restore();
  petals(ctx, t, 36, { color: '#FFC2CE', size: 12, fall: 50, drift: 40 });
  bokeh(ctx, t, 10, { seed: 44 });
});

// ---- Y. wide moon -----------------------------------------------------
SHOT(19.92, 20.70, 'page', (ctx, lt, dur, t) => {
  worldCliff(ctx, t, { moonX: 1060, moonY: 360, warm: .2 });
  ctx.save(); ctx.translate(1060, 360); ctx.scale(2.2, 2.2);
  ctx.save(); ctx.shadowColor = 'rgba(255,225,170,.8)'; ctx.shadowBlur = 40;
  ctx.beginPath(); ctx.arc(0, 0, 142, 0, TAU); ctx.fillStyle = '#FFEFC6'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#C99A72';
  for (const [x, y, r] of [[-40, -20, 22], [40, 40, 30], [-10, 70, 14], [50, -50, 12]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore(); ctx.restore();
  const bob = Math.sin(t * 1.6) * 3;
  girl(ctx, 1005, 570 + bob, 190, { expr: 'happy', sit: true, look: [.4, -.2], sway: Math.sin(t) * .4 });
  boy(ctx, 1140, 570 + bob, 195, { expr: 'smile', sit: true, look: [-.4, -.2], flip: true, sway: Math.sin(t + 1) * .4 });
  stars(ctx, t, 90, 3);
  ctx.save(); ctx.translate(1480, 830); ctx.rotate(-.05);
  noteCard(ctx, '第 38 封 · 未寄出', 0, 0, 0, { size: 32, maxW: 280, color: '#FFF3DC' });
  ctx.restore();
});

