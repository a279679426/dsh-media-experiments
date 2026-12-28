// shots_b.js — 20.7 → 37.6s
import { W, H, C, TAU, inkShape, blobPath, rrect, heartPath, starPath, sparkPath, txt, measure, mulberry, clamp, lerp, easeOut, easeInOut, skyGrad, radialGlow, sunRays, halftone, grain, cam } from './core.js';
import { girl, boy, envelope, stamp, crane, paperPlane, moonFace, origamiBird } from './characters.js';
import { worldCliff, worldHills, worldStation, worldRain, worldSpace, worldMoonSeat, worldTrainDoor, worldKaleido, stars, clouds, sea, rain, petals, bokeh, speedLines, paperGrain } from './backgrounds.js';
import { SHOT, camPush, drift, vHatch, glowText, radialBurst, glow, pop, easeOutBack, vignetteSoft, paperPanel } from './stage.js';
import { umbrella, train, paperBoat, lantern, bigHeart, stickerLabel, stickyNote, speechBubble, tornPaper, tape, sparkBurst, mangaBurst, noteCard } from './props.js';

// ---- Z. letters explode ------------------------------------------------
SHOT(20.70, 21.32, 'flash', (ctx, lt, dur, t) => {
  skyGrad(ctx, '#2A1B2E', '#7C3F55');
  radialGlow(ctx, 960, 700, 760, 'rgba(255,200,140,.55)', 0);
  const p = clamp(lt / .55);
  for (let i = 0; i < 46; i++) {
    const a = i / 46 * TAU + .2;
    const r = 80 + p * (520 + (i % 5) * 90);
    const x = 960 + Math.cos(a) * r * .95, y = 700 + Math.sin(a) * r * .55 - p * 200;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a + p * 3 + i);
    ctx.globalAlpha = clamp(1.15 - p * .8);
    envelope(ctx, 0, 0, 36 + (i % 3) * 12); ctx.restore();
  }
  glow(ctx, 960, 640, 320, 'rgba(255,235,190,.65)');
  sparkBurst(ctx, 960, 660, 220 + p * 160, 14, t);
  ctx.save(); ctx.globalAlpha = clamp((p - .82) / .18); ctx.fillStyle = '#FFF9EE'; ctx.fillRect(0, 0, W, H); ctx.restore();
});

// ---- AA. giant type ---------------------------------------------------
SHOT(21.32, 22.12, 'stamp', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#E8455C'); g.addColorStop(.55, '#FF8FA8'); g.addColorStop(1, '#FFD9B6');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  halftone(ctx, 0, 0, W, H, { step: 30, r: 5, color: 'rgba(255,246,231,.16)', t });
  radialBurst(ctx, 960, 360, t, { color: 'rgba(255,246,231,.10)', n: 34 });
  camPush(ctx, lt, dur, { z0: 1.10, z1: 1.0 });
  const chars = [...'你终于说出口'];
  const size = 148, ls = 6;
  ctx.save(); ctx.font = `${size}px QingKe`;
  const ws = chars.map(c => ctx.measureText(c).width);
  ctx.restore();
  const total = ws.reduce((a, b) => a + b, 0) + ls * (chars.length - 1);
  // echo outline
  ctx.save(); ctx.globalAlpha = .22;
  txt(ctx, '你终于说出口', 960, 210, { size: 186, font: 'QingKe', fill: 'transparent', stroke: '#FFF6E7', lw: 4, ls: 8 });
  ctx.restore();
  let x = W / 2 - total / 2;
  for (let i = 0; i < chars.length; i++) {
    const pp = easeOutBack(clamp((lt - i * .045) / .36));
    ctx.save();
    ctx.globalAlpha = clamp((lt - i * .045) / .12);
    ctx.translate(x + ws[i] / 2, 380 + (1 - pp) * 80); ctx.rotate((1 - pp) * .22 * (i % 2 ? 1 : -1));
    txt(ctx, chars[i], 0, 0, { size, font: 'QingKe', fill: '#FFF6E7', stroke: '#3A2630', lw: 18, shadow: { y: 14, color: 'rgba(58,38,48,.35)' } });
    ctx.restore();
    x += ws[i] + ls;
  }
  boy(ctx, 900, 1040, 470, { expr: 'happy', look: [0, -.5], sway: Math.sin(t) * .4 });
  girl(ctx, 1500, 1040, 400, { expr: 'shy', look: [-.2, -.4], sway: Math.sin(t + 1) * .4 });
  ctx.save(); ctx.translate(1640, 680); ctx.rotate(.08); stickerLabel(ctx, '说出口了！', 0, 0, 0, { size: 50, bg: '#FFE08A' }); ctx.restore();
  sparkBurst(ctx, 900, 470, 150, 12, t);
});

// ---- AB. cheek kiss ---------------------------------------------------
SHOT(22.12, 22.92, 'heart', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFD8C0'); g.addColorStop(1, '#FF9DAE'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialBurst(ctx, 960, 460, t, { color: 'rgba(255,250,235,.18)', n: 30 });
  bokeh(ctx, t, 12, { seed: 66, color: 'rgba(255,240,210,' });
  camPush(ctx, lt, dur, { z0: 1.05, z1: 1.14 });
  speedLines(ctx, t, { cx: 960, cy: 480, n: 22, color: 'rgba(255,246,231,.20)', r0: 380 });
  boy(ctx, 1110, 1150, 620, { expr: 'closed', flip: true, rot: -.12, look: [-.6, 0], sway: 0 });
  girl(ctx, 890, 1150, 600, { expr: 'blush', rot: .07, look: [.6, 0], sway: 0 });
  sparkBurst(ctx, 1010, 700, 46, 7, t);
  for (let i = 0; i < 8; i++) {
    const ph = (t * .5 + i / 8) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .95;
    ctx.translate(965 + Math.sin(i * 2) * 440, 640 - ph * 360); ctx.rotate(Math.sin(t + i) * .3);
    inkShape(ctx, () => heartPath(ctx, 0, 0, 16 + (i % 3) * 10), i % 2 ? '#F0616D' : '#FFF6E7', { lw: 3 }); ctx.restore();
  }
  ctx.save(); ctx.translate(1290, 350); ctx.rotate(-.06); stickerLabel(ctx, '啾', 0, 0, 0, { size: 78, bg: '#FFF3DC' }); ctx.restore();
});

// ---- AC. weight of a heart -------------------------------------------
SHOT(22.92, 23.72, 'slideup', (ctx, lt, dur, t) => {
  worldSpace(ctx, t);
  camPush(ctx, lt, dur, { z0: 1.07, z1: 1.0 });
  const tilt = -.2 + Math.sin(t * 1.5) * .015;
  ctx.save(); ctx.translate(960, 340);
  // stand
  ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 330); ctx.stroke();
  ctx.fillStyle = '#C9A6D6'; ctx.beginPath(); ctx.ellipse(0, 336, 90, 20, 0, 0, TAU); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(58,38,48,.4)'; ctx.stroke();
  ctx.save(); ctx.rotate(tilt);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(-380, 0); ctx.lineTo(380, 0); ctx.stroke();
  ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
  for (const d of [-1, 1]) {
    ctx.save(); ctx.translate(d * 380, 0);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 100); ctx.stroke();
    inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 106, 130, 32, 0, 0, TAU); }, '#FFE3B8', { lw: 7 });
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
  // heart on left pan
  bigHeart(ctx, 960 - 380 - 20, 452, 120, t);
  // planets on right pan
  ctx.save(); ctx.translate(960 + 380, 480); ctx.rotate(-.2);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 46, 0, TAU); }, '#9AA6EC', { lw: 6 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 92, 24, 0, 0, TAU); }, 'rgba(255,220,170,.7)', { lw: 5 });
  ctx.restore();
  ctx.save(); ctx.translate(960 + 460, 350);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); }, '#FFD98F', { lw: 4 }); ctx.restore();
  ctx.save(); ctx.translate(1380, 200); ctx.rotate(-.08); stickerLabel(ctx, '你的分量', 0, 0, 0, { size: 56, bg: '#FFE08A' }); ctx.restore();
  stars(ctx, t, 50, 12, [0, 0, W, 500]);
  txt(ctx, '比整颗星球还重', 960, 900, { size: 46, font: 'Kuaile', fill: 'rgba(255,246,231,.9)', stroke: C.ink, lw: 7, ls: 3 });
});

// ---- AD. orbit ------------------------------------------------------
SHOT(23.72, 24.52, 'liquid', (ctx, lt, dur, t) => {
  worldSpace(ctx, t);
  ctx.save(); ctx.translate(960, 520);
  bigHeart(ctx, 0, 0, 230, t, { color: '#F0616D' });
  // orbit ring
  ctx.save(); ctx.strokeStyle = 'rgba(255,246,231,.28)'; ctx.lineWidth = 3; ctx.setLineDash([10, 16]);
  ctx.beginPath(); ctx.ellipse(0, 0, 520, 300, -.15, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.restore();
  const a = t * .8;
  const orbit = (ang, sc, flip) => {
    const x = 960 + Math.cos(ang) * 520, y = 520 + Math.sin(ang) * 300;
    return { x, y, s: sc * (0.85 + (Math.sin(ang) + 1) * .12), flip };
  };
  const p1 = orbit(a, 250, false), p2 = orbit(a + Math.PI, 250, true);
  girl(ctx, p1.x, p1.y + 120, p1.s, { expr: 'happy', look: [0, -.3], sway: Math.sin(t) * .4 });
  boy(ctx, p2.x, p2.y + 120, p2.s, { expr: 'smile', look: [0, -.3], sway: Math.sin(t + 1) * .4 });
  // string between them
  ctx.save(); ctx.strokeStyle = 'rgba(255,220,170,.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(960, 380, p2.x, p2.y); ctx.stroke(); ctx.restore();
  petals(ctx, t, 20, { color: '#FFD9E2', size: 8, fall: 26 });
  stars(ctx, t, 80, 4);
});

// ---- AE. pinky promise ------------------------------------------------
SHOT(24.52, 25.32, 'zoom', (ctx, lt, dur, t) => {
  const g = ctx.createRadialGradient(960, 620, 60, 960, 620, 900);
  g.addColorStop(0, '#FFE7CE'); g.addColorStop(.55, '#F0B49C'); g.addColorStop(1, '#7C4A5A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  bokeh(ctx, t, 16, { seed: 88, color: 'rgba(255,240,210,' });
  camPush(ctx, lt, dur, { z0: 1.04, z1: 1.12 });
  // sleeves
  for (const [x, col, rot] of [[790, '#FFF8EC', .1], [1130, '#8A98E3', -.1]]) {
    ctx.save(); ctx.translate(x, 1200); ctx.rotate(rot);
    inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-120, 260); ctx.lineTo(120, 260); ctx.lineTo(92, -60); ctx.lineTo(-92, -60); ctx.closePath(); }, col, { lw: 10 });
    ctx.restore();
  }
  const fist = (x, y, rot, dir) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(dir, 1);
    inkShape(ctx, () => rrect(ctx, -96, -60, 192, 210, 66), '#FFE2CA', { lw: 9 });
    for (let i = 0; i < 3; i++) {
      inkShape(ctx, () => rrect(ctx, -84 + i * 54, -96, 58, 74, 28), '#FFD9C0', { lw: 7 });
    }
    // thumb across the fingers
    inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(-58, -24, 72, 34, -.25, 0, TAU); }, '#FFE2CA', { lw: 8 });
    ctx.restore();
  };
  fist(850, 740, -.18, 1);
  fist(1070, 740, .18, -1);
  // two pinkies hooking (stroked capsules)
  const finger = (pts, w) => {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
    ctx.strokeStyle = C.ink; ctx.lineWidth = w + 11; ctx.stroke();
    ctx.strokeStyle = '#FFE2CA'; ctx.lineWidth = w; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = w * .22; ctx.stroke();
    ctx.restore();
  };
  finger([[886, 660], [900, 530], [1010, 530], [1022, 640]], 50);
  finger([[1034, 660], [1020, 550], [910, 550], [898, 630]], 46);
  // red string
  ctx.save(); ctx.strokeStyle = '#E1465C'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(880, 580); ctx.bezierCurveTo(930, 550, 990, 550, 1040, 580); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(880, 612); ctx.bezierCurveTo(930, 640, 990, 640, 1040, 612); ctx.stroke();
  ctx.strokeStyle = '#B22C44'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(912 + i * 24, 556); ctx.lineTo(920 + i * 24, 638); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(960, 440); ctx.rotate(t * .4);
  sparkBurst(ctx, 0, 0, 90, 9, t, '#FFE08A'); ctx.restore();
  for (let i = 0; i < 6; i++) {
    const ph = (t * .45 + i / 6) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .8; ctx.translate(500 + Math.sin(i * 2.4) * 700, 860 - ph * 620); ctx.rotate(Math.sin(t + i) * .3);
    inkShape(ctx, () => heartPath(ctx, 0, 0, 14 + (i % 3) * 8), i % 2 ? '#F0616D' : '#FFF6E7', { lw: 3 }); ctx.restore();
  }
  
});

// ---- AF. little monster ------------------------------------------------
SHOT(25.32, 26.12, 'blinds', (ctx, lt, dur, t) => {
  skyGrad(ctx, '#2A2038', '#4A2E44');
  radialGlow(ctx, 760, 540, 640, 'rgba(255,190,150,.28)', 0);
  // horns + tail behind her
  ctx.save(); ctx.translate(760, 1000);
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-120, -620); ctx.quadraticCurveTo(-220, -760, -90, -740); ctx.quadraticCurveTo(-80, -680, -60, -630); ctx.closePath(); }, '#E08FA8', { lw: 6 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(120, -620); ctx.quadraticCurveTo(220, -760, 90, -740); ctx.quadraticCurveTo(80, -680, 60, -630); ctx.closePath(); }, '#E08FA8', { lw: 6 });
  // tail
  ctx.strokeStyle = '#E08FA8'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(120, -180); ctx.bezierCurveTo(280, -140, 300, -20, 240, 40); ctx.stroke();
  inkShape(ctx, () => heartPath(ctx, 240, 60, 40), '#E08FA8', { lw: 5 });
  ctx.restore();
  girl(ctx, 760, 1000, 560, { expr: 'pout', look: [-.2, 0], pose: 'shy', sway: Math.sin(t) * .3, bob: Math.sin(t * 2) * 3 });
  boy(ctx, 1270, 1000, 580, { expr: 'smile', pose: 'hug', look: [-.5, 0], flip: true, sway: Math.sin(t + 1) * .3 });
  // hearts
  for (let i = 0; i < 8; i++) {
    const ph = (t * .5 + i / 8) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .9; ctx.translate(1020 + Math.sin(i) * 200, 640 - ph * 400);
    inkShape(ctx, () => heartPath(ctx, 0, 0, 18), i % 2 ? '#FF9DB2' : '#FFE08A', { lw: 3 }); ctx.restore();
  }
  ctx.save(); ctx.translate(320, 300); ctx.rotate(-.08); stickerLabel(ctx, '这样的我', 0, 0, 0, { size: 52, bg: '#FFF3DC' }); ctx.restore();
});

// ---- AG. head pat ------------------------------------------------------
SHOT(26.12, 26.92, 'confetti', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFE6D2'); g.addColorStop(1, '#FFB7A0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialBurst(ctx, 960, 500, t, { color: 'rgba(255,246,231,.2)', n: 28 });
  girl(ctx, 820, 1000, 520, { expr: 'dazzle', look: [.2, -.3], pose: 'shy', sway: Math.sin(t) * .4, bob: Math.sin(t * 2) * 2 });
  boy(ctx, 1160, 1000, 540, { expr: 'happy', pose: 'pat', look: [-.3, -.3], flip: true, sway: Math.sin(t + 1) * .3 });
  // ears popping
  const p = easeOutBack(clamp((lt - .15) / .4));
  ctx.save(); ctx.translate(820, 590); ctx.scale(p, p);
  for (const d of [-1, 1]) {
    ctx.save(); ctx.translate(d * 150, -30); ctx.rotate(d * .3);
    inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-40, 30); ctx.quadraticCurveTo(0, -90, 50, 20); ctx.quadraticCurveTo(0, 10, -40, 30); ctx.closePath(); }, '#FFB3C2', { lw: 5 }); ctx.restore();
  }
  ctx.restore();
  for (let i = 0; i < 26; i++) {
    const ph = (t * .6 + i / 26) % 1;
    ctx.save(); ctx.translate(200 + i * 62 + Math.sin(t * 2 + i) * 20, -40 + ph * 500); ctx.rotate(t * 3 + i);
    ctx.fillStyle = ['#F0616D', '#FFD166', '#8EDCC3', '#9AA6EC', '#FFF6E7'][i % 5];
    ctx.fillRect(-6, -10, 12, 20); ctx.restore();
  }
  ctx.save(); ctx.translate(330, 320); ctx.rotate(-.08); stickerLabel(ctx, '乖乖', 0, 0, 0, { size: 62, bg: '#FFF3DC' }); ctx.restore();
});

// ---- AH. kaleidoscope -------------------------------------------------
SHOT(26.92, 27.62, 'sunburst', (ctx, lt, dur, t) => {
  worldKaleido(ctx, t);
  ctx.save(); ctx.globalAlpha = .5; ctx.translate(960, 540); ctx.rotate(-t * .2);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(TAU / 12);
    ctx.strokeStyle = 'rgba(255,220,190,.25)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 900); ctx.stroke();
  }
  ctx.restore();
  txt(ctx, '都 是 我', 960, 960, { size: 54, font: 'Kuaile', fill: '#FFF6E7', stroke: C.ink, lw: 8, ls: 12 });
});

// ---- AI. all smiles ---------------------------------------------------
SHOT(27.62, 28.32, 'slices', (ctx, lt, dur, t) => {
  ctx.fillStyle = '#FFF3E2'; ctx.fillRect(0, 0, W, H);
  halftone(ctx, 0, 0, W, H, { step: 26, r: 3.4, color: 'rgba(240,97,109,.12)' });
  const cols = 4, rows = 2, cw = W / cols, ch = H / rows;
  for (let i = 0; i < cols * rows; i++) {
    const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
    ctx.save(); ctx.beginPath(); ctx.rect(x + 6, y + 6, cw - 12, ch - 12); ctx.clip();
    ctx.fillStyle = i % 2 ? '#FFE7D2' : '#FFD9E2'; ctx.fillRect(x, y, cw, ch);
    if (i === 5) {
      // him in the middle
      boy(ctx, x + cw / 2, y + ch - 20, 400, { expr: 'happy', look: [0, 0], sway: Math.sin(t) * .4 });
      txt(ctx, '还是你', x + cw / 2, y + 90, { size: 56, font: 'Kuaile', fill: C.ink });
    } else {
      const expr = ['smile', 'happy', 'shy', 'laugh', 'wink', 'blush', 'dazzle', 'closed'][i];
      girl(ctx, x + cw / 2, y + ch - 20, 400, { expr, look: [(i % 3 - 1) * .2, 0], sway: Math.sin(t + i) * .3 });
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(58,38,48,.25)'; ctx.lineWidth = 4; ctx.strokeRect(x + 6, y + 6, cw - 12, ch - 12);
  }
});

// ---- AJ. pointing sticker --------------------------------------------
SHOT(28.32, 29.12, 'whip', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFEBD6'); g.addColorStop(1, '#FFC0A4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  radialBurst(ctx, 1100, 480, t, { color: 'rgba(240,97,109,.10)', n: 30 });
  boy(ctx, 1220, 1000, 620, { expr: 'happy', pose: 'point', look: [-.5, -.2], flip: true, sway: Math.sin(t) * .3 });
  girl(ctx, 720, 1000, 560, { expr: 'shy', pose: 'shy', look: [.6, -.2], sway: Math.sin(t + 1) * .4 });
  const p = easeOutBack(clamp((lt - .2) / .4));
  ctx.save(); ctx.translate(960, 300); ctx.rotate(-.06); ctx.scale(p, p);
  stickerLabel(ctx, '就要这样！', 0, 0, 0, { size: 92, bg: '#FFE08A' });
  ctx.restore();
  sparkBurst(ctx, 960, 330, 160, 12, t);
});

// ---- AK. doors closing ------------------------------------------------
SHOT(29.12, 29.92, 'tear', (ctx, lt, dur, t) => {
  worldTrainDoor(ctx, t);
  const p = easeOut(clamp(lt / .9));
  for (const d of [-1, 1]) {
    const w = 150 * (1 - p * .82);
    ctx.save(); ctx.translate(d === -1 ? 960 - 150 : 960 + 150, 0);
    inkShape(ctx, () => rrect(ctx, d === -1 ? -w : 0, 520, w, 520, 12), '#E7D6BE', { lw: 8 });
    ctx.fillStyle = '#4A3A4E'; ctx.fillRect(d === -1 ? -w + 40 : w - 58, 620, 18, 320);
    ctx.restore();
  }
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = 'rgba(255,230,170,.55)'; ctx.fillRect(930, 540, 60 * (1 - p), 460); ctx.restore();
  girl(ctx, 700, 1040, 520, { expr: 'cry', pose: 'reach', look: [.6, 0], sway: Math.sin(t) * .3 });
  boy(ctx, 1180, 1040, 530, { expr: 'shock', look: [-.6, 0], flip: true, sway: 0 });
  ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(880, 830); ctx.lineTo(960, 820); ctx.stroke(); ctx.restore();
  speedLines(ctx, t, { cx: 960, cy: 720, n: 30, color: 'rgba(255,246,231,.3)', r0: 420 });
  // foreground doors closing in
  for (const d of [-1, 1]) {
    const w = 420 - p * 290;
    ctx.save();
    inkShape(ctx, () => rrect(ctx, d === -1 ? -40 : W - w + 40, 260, w, 900, 18), '#E7D6BE', { lw: 9, shadow: { y: 20, blur: 30 } });
    inkShape(ctx, () => rrect(ctx, d === -1 ? W * .5 - 470 : W * .5 + 470 - w + 20, 300, Math.max(0, w - 120), 820, 10), '#F2E4CD', { lw: 5 });
    ctx.restore();
  }
  ctx.save(); ctx.translate(300, 240); ctx.rotate(-.1); stickerLabel(ctx, '！', 0, 0, 0, { size: 110, bg: '#F0616D', fg: '#FFF6E7' }); ctx.restore();
});

// ---- AL. train leaves -------------------------------------------------
SHOT(29.92, 30.72, 'slices', (ctx, lt, dur, t) => {
  worldStation(ctx, t, { dusk: true });
  train(ctx, 2200 - lt * 520, 700, 700, t);
  ctx.save(); ctx.translate(640, 1000); ctx.rotate(.2);
  inkShape(ctx, () => rrect(ctx, -90, -70, 180, 130, 16), '#C97A60', { lw: 7 });
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -70, 46, Math.PI, 0); ctx.stroke(); ctx.restore();
  girl(ctx, 900, 1010, 480, { expr: 'cry', look: [.5, 0], pose: 'hug', sway: Math.sin(t) * .3 });
  boy(ctx, 1110, 1010, 500, { expr: 'sad', look: [-.5, 0], flip: true, sway: Math.sin(t + 1) * .3 });
  for (let i = 0; i < 10; i++) {
    ctx.save(); ctx.translate(((i * 260 + t * 300) % (W + 200)) - 100, 500 + (i * 71 % 340)); ctx.rotate(t * 4 + i);
    ctx.fillStyle = '#FFF3DC'; ctx.fillRect(-24, -14, 48, 28); ctx.fillStyle = C.coral; ctx.fillRect(-24, -14, 7, 28); ctx.restore();
  }
});

// ---- AM. platform wide -----------------------------------------------
SHOT(30.72, 31.52, 'slideup', (ctx, lt, dur, t) => {
  camPush(ctx, lt, dur, { z0: 1.14, z1: 1.0 });
  worldStation(ctx, t, { dusk: true });
  girl(ctx, 900, 1010, 230, { expr: 'sad', look: [.4, 0], sway: Math.sin(t) * .3 });
  boy(ctx, 1040, 1010, 235, { expr: 'sad', look: [-.4, 0], flip: true, sway: Math.sin(t + 1) * .3 });
  ctx.save(); ctx.globalAlpha = .18; ctx.fillStyle = '#2A1B26';
  ctx.beginPath(); ctx.moveTo(890, 1010); ctx.lineTo(1040, 1010); ctx.lineTo(1380, 1080); ctx.lineTo(700, 1080); ctx.closePath(); ctx.fill(); ctx.restore();
  for (let i = 0; i < 12; i++) {
    ctx.save(); ctx.translate(((i * 300 + t * 220) % (W + 300)) - 150, 300 + (i * 97 % 500)); ctx.rotate(t * 5 + i);
    ctx.fillStyle = 'rgba(255,243,220,.8)'; ctx.fillRect(-22, -13, 44, 26); ctx.restore();
  }
});

// ---- AN. hands clasped -----------------------------------------------
SHOT(31.52, 32.32, 'heart', (ctx, lt, dur, t) => {
  const g = ctx.createRadialGradient(960, 640, 80, 960, 640, 900);
  g.addColorStop(0, '#FFE8CE'); g.addColorStop(.55, '#F2B49A'); g.addColorStop(1, '#7C4A5A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  bokeh(ctx, t, 18, { seed: 99, color: 'rgba(255,240,210,' });
  camPush(ctx, lt, dur, { z0: 1.03, z1: 1.1 });
  // forearms
  ctx.save(); ctx.translate(690, 1220); ctx.rotate(-.32);
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-110, 300); ctx.lineTo(110, 300); ctx.lineTo(96, -60); ctx.lineTo(-96, -60); ctx.closePath(); }, '#FFF8EC', { lw: 10 });
  ctx.restore();
  ctx.save(); ctx.translate(1230, 1220); ctx.rotate(.32);
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-110, 300); ctx.lineTo(110, 300); ctx.lineTo(96, -60); ctx.lineTo(-96, -60); ctx.closePath(); }, '#8A98E3', { lw: 10 });
  ctx.restore();
  // clasped hands mass
  ctx.save(); ctx.translate(960, 730); ctx.rotate(-.04);
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 250, 150, 0, 0, TAU); }, '#FFE2CA', { lw: 10, shadow: { y: 14, blur: 20 } });
  // finger ridges crossing the mass
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const y = -95 + i * 52;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 30;
    ctx.beginPath(); ctx.moveTo(-190 + i * 12, y); ctx.quadraticCurveTo(0, y + 26, 190 - i * 12, y - 8); ctx.stroke();
    ctx.strokeStyle = i % 2 ? '#FFD9C0' : '#FFE2CA'; ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(-190 + i * 12, y); ctx.quadraticCurveTo(0, y + 26, 190 - i * 12, y - 8); ctx.stroke();
  }
  ctx.restore();
  // thumbs
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(-70, -120, 86, 38, -.35, 0, TAU); }, '#FFE2CA', { lw: 8 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(80, -128, 80, 36, .3, 0, TAU); }, '#FFE2CA', { lw: 8 });
  ctx.restore();
  // red string
  ctx.save(); ctx.strokeStyle = '#E1465C'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(720, 800); ctx.bezierCurveTo(840, 640, 1080, 660, 1210, 820); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(720, 840); ctx.bezierCurveTo(860, 940, 1060, 920, 1210, 860); ctx.stroke();
  ctx.strokeStyle = '#B22C44'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(830 + i * 44, 690); ctx.lineTo(842 + i * 44, 930); ctx.stroke(); }
  ctx.restore();
  glow(ctx, 960, 720, 330, 'rgba(255,235,190,.3)');
  for (let i = 0; i < 5; i++) {
    const ph = (t * .5 + i / 5) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .85; ctx.translate(700 + i * 120, 640 - ph * 380); ctx.rotate(Math.sin(t + i) * .3);
    inkShape(ctx, () => heartPath(ctx, 0, 0, 16 + (i % 3) * 8), i % 2 ? '#F0616D' : '#FFF6E7', { lw: 3 }); ctx.restore();
  }
  
});

// ---- AO. sitting on the moon ----------------------------------------
SHOT(32.32, 33.12, 'zoom', (ctx, lt, dur, t) => {
  worldSpace(ctx, t);
  // crescent moon
  ctx.save(); ctx.translate(960, 780);
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.arc(0, 0, 430, .38 * Math.PI, 1.62 * Math.PI);
    ctx.arc(180, 0, 360, 1.52 * Math.PI, .48 * Math.PI, true); ctx.closePath();
  }, '#FFE1A0', { lw: 10, shadow: { color: 'rgba(255,220,150,.4)', blur: 70, y: 0 } });
  ctx.restore();
  camPush(ctx, lt, dur, { z0: 1.08, z1: 1.0 });
  const bob = Math.sin(t * 2) * 3;
  girl(ctx, 850, 640 + bob, 260, { expr: 'happy', sit: true, look: [.4, -.2], sway: Math.sin(t) * .4 });
  boy(ctx, 1080, 640 + bob, 265, { expr: 'smile', sit: true, look: [-.4, -.2], flip: true, sway: Math.sin(t + 1) * .4 });
  // little legs swinging
  for (let i = 0; i < 2; i++) {
    ctx.save(); ctx.translate(850 + i * 230, 640); ctx.rotate(-.5 + Math.sin(t * 3 + i) * .2);
    inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 40, 16, 44, 0, 0, TAU); }, '#4E3340', { lw: 5 }); ctx.restore();
  }
  stars(ctx, t, 120, 8);
  for (let i = 0; i < 8; i++) {
    const ph = (t * .3 + i / 8) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .8;
    ctx.translate(200 + i * 220, -100 + ph * 700); ctx.rotate(ph * 4);
    paperPlane(ctx, 0, 0, 40, t); ctx.restore();
  }
});

// ---- AP. postmark pullback -------------------------------------------
SHOT(33.12, 33.96, 'iris', (ctx, lt, dur, t) => {
  worldSpace(ctx, t);
  const p = easeInOut(clamp(lt / dur));
  const z = lerp(1.5, 1.0, p);
  ctx.save(); ctx.translate(960, 600); ctx.scale(z, z); ctx.translate(-960, -600); ctx.rotate(-.05 + p * .05);
  ctx.save(); ctx.translate(960, 600); ctx.rotate(-.04);
  inkShape(ctx, () => rrect(ctx, -760, -470, 1520, 940, 16), '#FFF6E4', { lw: 14, shadow: { y: 30, blur: 60, color: 'rgba(0,0,0,.35)' } });
  ctx.beginPath(); ctx.moveTo(-760, -470); ctx.lineTo(0, 110); ctx.lineTo(760, -470);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.stroke();
  // stamp ring
  ctx.save(); ctx.translate(430, -210); ctx.rotate(.12);
  ctx.strokeStyle = 'rgba(240,97,109,.85)'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(0, 0, 195, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 165, 0, TAU); ctx.stroke();
  txt(ctx, 'POST', 0, -40, { size: 40, font: 'QingKe', fill: '#F0616D', ls: 4 });
  txt(ctx, '回信 · 2026', 0, 30, { size: 26, font: 'Kuaile', fill: '#F0616D' });
  ctx.restore();
  // moon postmark
  ctx.save(); ctx.translate(430, -210); ctx.rotate(.12);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 86, 0, TAU); }, '#FFE6B8', { lw: 7 });
  ctx.save(); ctx.globalAlpha = .2; ctx.fillStyle = '#C99A72';
  for (const [x, y, r] of [[-26, -18, 14], [22, 24, 20]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore(); ctx.restore();
  // the pair
  girl(ctx, -95, 130, 215, { expr: 'happy', sit: true, look: [.4, -.2] });
  boy(ctx, 60, 130, 220, { expr: 'smile', sit: true, look: [-.4, -.2], flip: true });
  ctx.save(); ctx.globalAlpha = .55; txt(ctx, '给 阿澈 · 收', -470, 330, { size: 34, font: 'MaShan', fill: '#5A3E48', ls: 3 }); ctx.restore();
  // written address lines
  ctx.save(); ctx.globalAlpha = .5; ctx.strokeStyle = '#8C6A72'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-560, 250 + i * 54); ctx.lineTo(-120, 250 + i * 54); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp((p - .45) * 2.4); ctx.translate(1500, 880); ctx.rotate(-.08);
  stickerLabel(ctx, '寄 出', 0, 0, 0, { size: 66, bg: '#F0616D', fg: '#FFF6E7' }); ctx.restore();
});

// ---- AQ. end card ----------------------------------------------------
SHOT(33.96, 35.20, 'page', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#F9E4C4'); g.addColorStop(.6, '#F2D3AC'); g.addColorStop(1, '#E8BE93');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  halftone(ctx, 0, 0, W, H, { step: 34, r: 4, color: 'rgba(240,97,109,.06)', t });
  radialBurst(ctx, 960, 430, t, { color: 'rgba(255,255,255,.28)', n: 30 });
  // frame
  ctx.save(); ctx.strokeStyle = 'rgba(58,38,48,.35)'; ctx.lineWidth = 3;
  ctx.strokeRect(70, 60, W - 140, H - 120);
  ctx.strokeStyle = 'rgba(240,97,109,.35)'; ctx.lineWidth = 2;
  ctx.strokeRect(86, 76, W - 172, H - 152); ctx.restore();
  tape(ctx, 320, 210, 200, -.66); tape(ctx, 1600, 210, 200, .66);
  // postmark ring
  ctx.save(); ctx.translate(1400, 330); ctx.rotate(.14); ctx.globalAlpha = .5;
  ctx.strokeStyle = '#F0616D'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 160, 0, TAU); ctx.stroke();
  txt(ctx, 'A  LETTER  FOR  YOU', 0, -30, { size: 22, font: 'QingKe', fill: '#F0616D', ls: 2 });
  txt(ctx, '2026 · 03', 0, 20, { size: 26, font: 'Kuaile', fill: '#F0616D' });
  ctx.restore();
  const p = easeOutBack(clamp(lt / .6));
  ctx.save(); ctx.translate(960, 450); ctx.scale(.9 + .1 * p, .9 + .1 * p);
  glowText(ctx, '《回信》', 0, 0, { size: 232, fill: '#FFF6E7', stroke: C.ink, lw: 20, ls: 8 });
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp((lt - .3) / .5);
  txt(ctx, 'A  L E T T E R  T H A T  F I N D S  Y O U', W / 2, 650, { size: 27, font: 'QingKe', fill: C.ink, ls: 4 });
  ctx.strokeStyle = C.coral; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(760, 700); ctx.lineTo(1160, 700); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.translate(1560, 840); ctx.rotate(-.12); ctx.scale(.9, .9);
  stamp(ctx, 0, 0, 200); ctx.restore();
  // dashed trail + plane
  ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = 'rgba(58,38,48,.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(180, 930); ctx.bezierCurveTo(340, 800, 520, 760, 700, 760); ctx.stroke(); ctx.restore();
  paperPlane(ctx, 210 + lt * 90, 900 - lt * 30, 110, t, -.25);
  ctx.save(); ctx.translate(960, 880); ctx.rotate(-.02);
  txt(ctx, '原创动画 · 音乐：疑心病', 0, 0, { size: 38, font: 'Kuaile', fill: 'rgba(58,38,48,.78)' });
  ctx.restore();
  petals(ctx, t, 14, { color: '#FFC2CE', size: 8, fall: 26 });
});

// ---- AR. tagline -----------------------------------------------------
SHOT(35.20, 36.60, 'cut', (ctx, lt, dur, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#31243A'); g.addColorStop(.55, '#5A3A52'); g.addColorStop(1, '#8C5A5E');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  stars(ctx, t, 60, 21, [0, 0, W, 420]);
  bokeh(ctx, t, 12, { seed: 55, color: 'rgba(255,220,180,' });
  // postcard
  const p = easeOutBack(clamp(lt / .55));
  ctx.save(); ctx.translate(960, 540); ctx.rotate(-.02); ctx.scale(.94 + .06 * p, .94 + .06 * p);
  ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#1A0F18';
  ctx.fillRect(-650 + 12, -380 + 20, 1300, 760); ctx.restore();
  ctx.fillStyle = '#FFF6E4'; ctx.fillRect(-650, -380, 1300, 760);
  ctx.strokeStyle = 'rgba(58,38,48,.3)'; ctx.lineWidth = 4; ctx.strokeRect(-650, -380, 1300, 760);
  // address lines
  ctx.save(); ctx.globalAlpha = .35; ctx.strokeStyle = '#8C6A72'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(180, 120 + i * 58); ctx.lineTo(560, 120 + i * 58); ctx.stroke(); }
  ctx.restore();
  // stamp
  ctx.save(); ctx.translate(470, -250); ctx.rotate(.08); ctx.scale(.7, .7); stamp(ctx, 0, 0, 190); ctx.restore();
  // tagline
  const q = clamp((lt - .15) / .7);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(0, -60);
  txt(ctx, '怀疑是风，回信是你', 0, 0, { size: 96, font: 'Kuaile', fill: C.ink, stroke: '#FFF6E4', lw: 7, ls: 2 });
  ctx.strokeStyle = C.coral; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-420, 78); ctx.quadraticCurveTo(0, 92, 420, 74); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp((lt - .45) / .6);
  txt(ctx, '— 一封没有寄出的信，也有抵达的方式 —', 0, 170, { size: 36, font: 'Kuaile', fill: 'rgba(58,38,48,.7)', ls: 2 });
  ctx.restore();
  // wax seal
  ctx.save(); ctx.translate(0, 290); ctx.scale(.85, .85);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); }, '#F0616D', { lw: 6 });
  inkShape(ctx, () => heartPath(ctx, 0, 2, 28), '#FFF6E4', { lw: 4 });
  ctx.restore();
  ctx.restore();
  // plane
  paperPlane(ctx, 300 + lt * 100, 760 - lt * 20, 86, t, -.2);
  txt(ctx, 'A N I M A T I O N   ·   2 0 2 6', 960, 1010, { size: 24, font: 'QingKe', fill: 'rgba(255,246,231,.65)', ls: 5 });
});

// ---- AS. end fade ----------------------------------------------------
SHOT(36.60, 37.60, 'cut', (ctx, lt, dur, t) => {
  skyGrad(ctx, '#2A1B26', '#43293A');
  const a = clamp((lt - .1) / .8);
  ctx.save(); ctx.globalAlpha = 1 - a;
  // starry last frame
  stars(ctx, t, 60, 5);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = a;
  ctx.translate(960, 500);
  glow(ctx, 0, 0, 300, 'rgba(255,220,170,.18)');
  sparkPath(ctx, 0, 0, 30, t * .2); ctx.fillStyle = '#FFE6B8'; ctx.fill();
  txt(ctx, 'E N D', 0, 130, { size: 30, font: 'QingKe', fill: 'rgba(255,246,231,.7)', ls: 10 });
  ctx.restore();
});
