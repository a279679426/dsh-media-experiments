// characters.js — original paper-cut chibi cast (v2)
import { C, TAU, inkShape, blobPath, heartPath, clamp, lerp, capsule, rrect, starPath, txt } from './core.js';

const SKIN = '#FFE2CA';
const OUT = C.ink;
function blinkAt(t) {
  const p = t % 4.1;
  if (p > .16) return 1;
  return p < .06 ? .15 + p / .06 * .85 : 1 - (p - .06) / .1;
}
const GIRL_HAIR = '#6FD3B8', GIRL_HAIR_D = '#57BFA4', GIRL_HAIR_L = '#8FE3CC';
const BOY_HAIR = '#3B5668', BOY_HAIR_D = '#2E4557';

// ---------------- face ----------------
function eye(ctx, x, y, s, { open = 1, look = [0, 0], happy = false, spark = 0 } = {}) {
  ctx.save(); ctx.translate(x, y);
  if (happy) {
    ctx.strokeStyle = OUT; ctx.lineWidth = s * .3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, s * .22, s * .55, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  } else if (open < .12) {
    ctx.strokeStyle = OUT; ctx.lineWidth = s * .26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.quadraticCurveTo(0, -s * .12, s * .5, 0); ctx.stroke();
  } else {
    const rx = s * .66, ry = s * .9 * open;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    const g = ctx.createLinearGradient(0, -ry, 0, ry);
    g.addColorStop(0, '#3B2A33'); g.addColorStop(.55, '#2A1B24'); g.addColorStop(1, '#46303B');
    ctx.fillStyle = g; ctx.fill();
    if (spark > .5) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.clip();
      ctx.fillStyle = '#FFD35C'; ctx.beginPath(); ctx.arc(0, s * .05, s * .4, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(-rx * .3 + look[0] * s * .12, -ry * .34 + look[1] * s * .12, s * .24, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(rx * .34 + look[0] * s * .12, ry * .3 + look[1] * s * .12, s * .1, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98);
    ctx.strokeStyle = OUT; ctx.lineWidth = s * .2; ctx.stroke();
  }
  ctx.restore();
}
function brow(ctx, x, y, s, dir, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang * dir);
  ctx.strokeStyle = '#6B4652'; ctx.lineWidth = s * .13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * .3, s * .04); ctx.quadraticCurveTo(0, -s * .12, s * .3, s * .02); ctx.stroke();
  ctx.restore();
}
function mouth(ctx, x, y, s, { type = 'smile', open = 0 } = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = '#A24E5D'; ctx.lineWidth = s * .16; ctx.lineCap = 'round';
  if (open > .06 || type === 'sing') {
    const h = s * (.2 + open * .42), w = s * (.28 + open * .12);
    ctx.beginPath(); ctx.ellipse(0, h * .16, w, h, 0, 0, TAU);
    ctx.fillStyle = '#8E3A4A'; ctx.fill(); ctx.strokeStyle = '#6E2B38'; ctx.lineWidth = s * .1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, h * .52, w * .5, h * .34, 0, 0, TAU); ctx.fillStyle = '#F2748B'; ctx.fill();
  } else if (type === 'smile') {
    ctx.beginPath(); ctx.arc(0, -s * .16, s * .26, .22 * Math.PI, .78 * Math.PI); ctx.stroke();
  } else if (type === 'grin') {
    ctx.beginPath(); ctx.arc(0, -s * .12, s * .38, .05 * Math.PI, .95 * Math.PI); ctx.closePath();
    ctx.fillStyle = '#8E3A4A'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * .24, -s * .04); ctx.lineTo(s * .24, -s * .04); ctx.strokeStyle = '#fff'; ctx.lineWidth = s * .11; ctx.stroke();
  } else if (type === 'o') {
    ctx.beginPath(); ctx.ellipse(0, 0, s * .13, s * .18, 0, 0, TAU); ctx.fillStyle = '#8E3A4A'; ctx.fill();
  } else if (type === 'sad') {
    ctx.beginPath(); ctx.arc(0, s * .26, s * .26, 1.18 * Math.PI, 1.82 * Math.PI); ctx.stroke();
  } else if (type === 'flat') {
    ctx.beginPath(); ctx.moveTo(-s * .16, 0); ctx.lineTo(s * .16, 0); ctx.stroke();
  } else if (type === 'pout') {
    ctx.beginPath(); ctx.moveTo(-s * .2, s * .04); ctx.quadraticCurveTo(0, s * .22, s * .2, s * .02); ctx.stroke();
  }
  ctx.restore();
}
function blush(ctx, x, y, s, a = .6) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#FF9BAE';
  ctx.beginPath(); ctx.ellipse(x, y, s * .95, s * .52, 0, 0, TAU); ctx.fill();
  ctx.globalAlpha *= .55; ctx.strokeStyle = '#F2738C'; ctx.lineWidth = s * .1; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(x + i * s * .42, y - s * .18); ctx.lineTo(x + i * s * .42 + s * .16, y + s * .18); ctx.stroke(); }
  ctx.restore();
}
function tear(ctx, x, y, s, t) {
  const yy = y + (t * 30 % 24) * s * .018;
  ctx.save(); ctx.fillStyle = '#9ED8F7'; ctx.strokeStyle = '#4A8FB0'; ctx.lineWidth = s * .07;
  ctx.beginPath(); ctx.ellipse(x, yy, s * .17, s * .26, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function face(ctx, s, o) {
  const { expr = 'smile', look = [0, 0], sing = 0, t = 0, brows: showBrows = true, blink = 1 } = o;
  const ex = s * .103, ey = s * .008, es = s * .076;
  let happy = false, open = 1, spark = 0, mt = 'smile', browAng = 0, brows = showBrows, blushA = .55, tearOn = false;
  switch (expr) {
    case 'smile': mt = 'smile'; break;
    case 'happy': mt = 'grin'; blushA = .8; break;
    case 'laugh': happy = true; mt = 'grin'; blushA = .9; break;
    case 'shy': happy = true; mt = 'smile'; blushA = 1; break;
    case 'sad': browAng = -.3; mt = 'sad'; blushA = .3; open = .92; break;
    case 'cry': browAng = -.42; mt = 'sad'; tearOn = true; open = .68; blushA = .7; break;
    case 'angry': browAng = .42; mt = 'pout'; open = .7; blushA = .45; break;
    case 'shock': open = 1.3; mt = 'o'; browAng = .12; blushA = .35; break;
    case 'blush': happy = true; mt = 'smile'; blushA = 1; break;
    case 'closed': happy = true; mt = 'smile'; break;
    case 'wink': mt = 'grin'; brows = false; break;
    case 'dazzle': spark = 1; mt = 'grin'; blushA = .85; break;
    case 'sing': mt = 'sing'; break;
    case 'singsoft': mt = 'smile'; break;
    case 'pout': mt = 'pout'; blushA = .6; break;
  }
  if (!['closed','laugh','shy','blush','wink','dazzle'].includes(expr)) open *= blink;
  if (expr === 'wink') {
    eye(ctx, -ex, ey, es, { happy: true });
    eye(ctx, ex, ey, es, { open: 1, look, spark });
  } else {
    eye(ctx, -ex, ey, es, { open, look, happy, spark });
    eye(ctx, ex, ey, es, { open, look, happy, spark });
  }
  if (brows) {
    brow(ctx, -ex, -s * .078, es, 1, browAng);
    brow(ctx, ex, -s * .078, es, -1, browAng);
  }
  ctx.save(); ctx.fillStyle = 'rgba(200,120,120,.55)';
  ctx.beginPath(); ctx.ellipse(0, s * .062, s * .012, s * .008, 0, 0, TAU); ctx.fill(); ctx.restore();
  blush(ctx, -s * .155, s * .085, es * .72, blushA);
  blush(ctx, s * .155, s * .085, es * .72, blushA);
  mouth(ctx, 0, s * .125, es, { type: mt, open: sing });
  if (tearOn) { tear(ctx, s * .115, s * .11, es, t); tear(ctx, -s * .115, s * .11, es * .8, t + 3); }
}

// ---------------- hair ----------------
function fringeLine(ctx, s, style) {
  if (style === 'bob') {
    ctx.moveTo(-s * .253, -s * .05);
    ctx.quadraticCurveTo(-s * .215, -s * .085, -s * .165, -s * .098);
    ctx.quadraticCurveTo(-s * .115, -s * .118, -s * .06, -s * .105);
    ctx.quadraticCurveTo(-s * .005, -s * .125, s * .05, -s * .107);
    ctx.quadraticCurveTo(s * .11, -s * .12, s * .16, -s * .098);
    ctx.quadraticCurveTo(s * .215, -s * .082, s * .253, -s * .05);
  } else {
    ctx.moveTo(-s * .253, -s * .04);
    ctx.quadraticCurveTo(-s * .225, -s * .075, -s * .2, -s * .072);
    ctx.quadraticCurveTo(-s * .185, -s * .115, -s * .15, -s * .112);
    ctx.quadraticCurveTo(-s * .125, -s * .085, -s * .095, -s * .1);
    ctx.quadraticCurveTo(-s * .07, -s * .128, -s * .03, -s * .118);
    ctx.quadraticCurveTo(s * .005, -s * .095, s * .04, -s * .108);
    ctx.quadraticCurveTo(s * .08, -s * .13, s * .12, -s * .108);
    ctx.quadraticCurveTo(s * .17, -s * .088, s * .195, -s * .062);
    ctx.quadraticCurveTo(s * .225, -s * .055, s * .253, -s * .04);
  }
}
function hairCap(ctx, s, color, style) {
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 0, s * .253, s * .247, 0, 0, TAU); ctx.clip();
  ctx.beginPath();
  fringeLine(ctx, s, style);
  ctx.lineTo(s * .3, -s * .3); ctx.lineTo(-s * .3, -s * .3); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.strokeStyle = OUT; ctx.lineWidth = s * .029; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  fringeLine(ctx, s, style); ctx.stroke();
  ctx.restore();
}

function girlHairBack(ctx, s) {
  inkShape(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(-s * .255, -s * .1);
    ctx.bezierCurveTo(-s * .345, s * .01, -s * .325, s * .18, -s * .275, s * .235);
    ctx.quadraticCurveTo(-s * .24, s * .275, -s * .19, s * .225);
    ctx.quadraticCurveTo(0, s * .265, s * .19, s * .225);
    ctx.quadraticCurveTo(s * .24, s * .275, s * .275, s * .235);
    ctx.bezierCurveTo(s * .325, s * .18, s * .345, s * .01, s * .255, -s * .1);
    ctx.bezierCurveTo(s * .23, -s * .25, s * .11, -s * .3, 0, -s * .3);
    ctx.bezierCurveTo(-s * .11, -s * .3, -s * .23, -s * .25, -s * .255, -s * .1);
    ctx.closePath();
  }, GIRL_HAIR_D, { lw: s * .03, shadow: { y: s * .015, blur: s * .025 } });
}

function girlHairFront(ctx, s, sway = 0) {
  hairCap(ctx, s, GIRL_HAIR, 'bob');
  // side locks framing the cheeks
  for (const d of [-1, 1]) {
    inkShape(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(d * s * .222, -s * .13);
      ctx.bezierCurveTo(d * s * .285, -s * .06, d * s * .3, s * .05, d * s * .275, s * .165 + d * sway * s * .008);
      ctx.quadraticCurveTo(d * s * .245, s * .2, d * s * .225, s * .16);
      ctx.bezierCurveTo(d * s * .235, s * .06, d * s * .22, -s * .02, d * s * .2, -s * .09);
      ctx.closePath();
    }, GIRL_HAIR, { lw: s * .027 });
  }
  // inner strand details
  ctx.save(); ctx.strokeStyle = 'rgba(58,38,48,.28)'; ctx.lineWidth = s * .012; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * .14, -s * .2); ctx.quadraticCurveTo(-s * .155, -s * .16, -s * .145, -s * .14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(s * .1, -s * .21); ctx.quadraticCurveTo(s * .115, -s * .17, s * .105, -s * .145); ctx.stroke();
  ctx.restore();
  // shine
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = s * .018; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -s * .035, s * .195, Math.PI * 1.12, Math.PI * 1.44); ctx.stroke();
  ctx.restore();
  // crescent clip
  ctx.save(); ctx.translate(-s * .185, -s * .155); ctx.rotate(-.25);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, s * .048, .42 * Math.PI, 1.58 * Math.PI); ctx.arc(s * .014, 0, s * .036, 1.5 * Math.PI, .5 * Math.PI, true); ctx.closePath(); }, C.gold, { lw: s * .014 });
  ctx.restore();
  // ahoge
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-s * .02, -s * .292);
    ctx.bezierCurveTo(s * .0 + sway * s * .006, -s * .37, s * .06, -s * .4, s * .075, -s * .45);
    ctx.bezierCurveTo(s * .02, -s * .41, -s * .035, -s * .35, -s * .06, -s * .285);
    ctx.closePath();
  }, GIRL_HAIR, { lw: s * .021 });
}

function boyHairBack(ctx, s) {
  inkShape(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(-s * .25, -s * .03);
    ctx.bezierCurveTo(-s * .31, -s * .2, -s * .2, -s * .31, -s * .04, -s * .32);
    ctx.bezierCurveTo(s * .12, -s * .33, s * .3, -s * .26, s * .265, -s * .04);
    ctx.bezierCurveTo(s * .2, -s * .07, s * .1, -s * .09, 0, -s * .08);
    ctx.bezierCurveTo(-s * .12, -s * .075, -s * .2, -s * .06, -s * .25, -s * .03);
    ctx.closePath();
  }, BOY_HAIR_D, { lw: s * .028, shadow: { y: s * .015, blur: s * .025 } });
}

function boyHairFront(ctx, s, sway = 0) {
  hairCap(ctx, s, BOY_HAIR, 'spike');
  // soft side wisps
  for (const d of [-1, 1]) {
    inkShape(ctx, () => {
      ctx.beginPath(); ctx.moveTo(d * s * .235, -s * .13);
      ctx.quadraticCurveTo(d * s * .3, -s * .1, d * s * .29, -s * .02);
      ctx.quadraticCurveTo(d * s * .26, -s * .055, d * s * .225, -s * .075);
      ctx.closePath();
    }, BOY_HAIR, { lw: s * .022 });
  }
  // cowlick
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(s * .01, -s * .31);
    ctx.bezierCurveTo(s * .07, -s * .4, s * .16, -s * .44, s * .225, -s * .42);
    ctx.bezierCurveTo(s * .16, -s * .38, s * .1, -s * .34, s * .07, -s * .29);
    ctx.closePath();
  }, BOY_HAIR, { lw: s * .022 });
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = s * .018; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -s * .05, s * .185, Math.PI * 1.12, Math.PI * 1.48); ctx.stroke();
  ctx.restore();
}

// ---------------- arm IK ----------------
function ik(sx, sy, tx, ty, l1, l2, side) {
  let dx = tx - sx, dy = ty - sy;
  let d = Math.hypot(dx, dy);
  const maxd = l1 + l2 - 1;
  if (d > maxd) { const k = maxd / d; dx *= k; dy *= k; d = maxd; }
  d = Math.max(1, d);
  const base = Math.atan2(dy, dx);
  const a = Math.acos(clamp((d * d + l1 * l1 - l2 * l2) / (2 * d * l1), -1, 1));
  const ang = base - side * a;
  return [sx + Math.cos(ang) * l1, sy + Math.sin(ang) * l1];
}
function drawArm(ctx, s, sx, sy, tx, ty, { side = 1, sleeve = '#FFF6E7', cuff = null, hand = SKIN, lw = s * .028, t = 0 } = {}) {
  const l1 = s * .17, l2 = s * .155;
  tx += Math.sin(t * 1.9 + side) * s * .005;
  ty += Math.cos(t * 1.6 + side) * s * .004;
  const [ex, ey] = ik(sx, sy, tx, ty, l1, l2, side);
  const hr = s * .055;
  inkShape(ctx, () => capsule(ctx, sx, sy, ex, ey, s * .052), sleeve, { lw });
  inkShape(ctx, () => capsule(ctx, ex, ey, tx, ty, s * .048), sleeve, { lw });
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(tx, ty, hr, 0, TAU); }, hand, { lw: s * .024 });
  return [ex, ey];
}

// ---------------- characters ----------------
export function girl(ctx, x, y, s, o = {}) {
  const {
    expr = 'smile', sing = 0, t = 0, flip = false, rot = 0, sway = 0, bob = 0, alpha = 1,
    look = [0, 0], pose = 'stand', letter = false, sit = false, armR = null, armL = null,
  } = o;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.scale(flip ? -1 : 1, 1); ctx.rotate(rot); ctx.translate(0, bob);
  const hipY = sit ? -s * .2 : 0;
  if (!sit) { ctx.save(); ctx.globalAlpha *= .15; ctx.fillStyle = '#4A2F3A'; ctx.beginPath(); ctx.ellipse(0, 0, s * .23, s * .04, 0, 0, TAU); ctx.fill(); ctx.restore(); }

  if (sit) {
    for (const i of [-1, 1]) {
      ctx.save(); ctx.translate(i * s * .065, -s * .2); ctx.rotate(-1.2 + i * .08);
      inkShape(ctx, () => capsule(ctx, 0, 0, 0, s * .16, s * .043), SKIN, { lw: s * .026 });
      inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, s * .18, s * .07, s * .045, 0, 0, TAU); }, '#6A4250', { lw: s * .022 });
      ctx.restore();
    }
  } else {
    for (const i of [-1, 1]) {
      ctx.save(); ctx.translate(i * s * .072, -s * .19);
      inkShape(ctx, () => capsule(ctx, 0, 0, 0, s * .14, s * .042), SKIN, { lw: s * .026 });
      inkShape(ctx, () => rrect(ctx, -s * .05, s * .09, s * .1, s * .07, s * .028), '#FFFDF6', { lw: s * .02 });
      inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(s * .01, s * .175, s * .07, s * .045, 0, 0, TAU); }, '#6A4250', { lw: s * .023 });
      ctx.restore();
    }
  }

  ctx.save(); ctx.translate(0, hipY);
  inkShape(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(-s * .12, -s * .44);
    ctx.bezierCurveTo(-s * .17, -s * .32, -s * .23, -s * .2, -s * .21, -s * .12);
    ctx.quadraticCurveTo(0, -s * .06, s * .21, -s * .12);
    ctx.bezierCurveTo(s * .23, -s * .2, s * .17, -s * .32, s * .12, -s * .44);
    ctx.closePath();
  }, '#F4C96B', { lw: s * .03, shadow: { y: s * .012, blur: s * .02 } });
  inkShape(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(-s * .115, -s * .48);
    ctx.quadraticCurveTo(0, -s * .52, s * .115, -s * .48);
    ctx.lineTo(s * .125, -s * .36);
    ctx.quadraticCurveTo(0, -s * .32, -s * .125, -s * .36);
    ctx.closePath();
  }, '#FFF8EC', { lw: s * .028 });
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .02; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * .075, -s * .465); ctx.lineTo(-s * .062, -s * .35); ctx.moveTo(s * .075, -s * .465); ctx.lineTo(s * .062, -s * .35); ctx.stroke();
  inkShape(ctx, () => rrect(ctx, -s * .06, -s * .235, s * .12, s * .085, s * .018), '#EBBD5B', { lw: s * .016 });
  inkShape(ctx, () => heartPath(ctx, 0, -s * .39, s * .022), C.coral, { lw: s * .008 });

  const shY = -s * .44, shX = s * .13;
  const hands = {
    stand: [[-s * .2, -s * .16], [s * .2, -s * .16]],
    hold: [[-s * .11, -s * .29], [s * .11, -s * .29]],
    reach: [[-s * .18, -s * .18], [s * .16, -s * .84]],
    umbrella: [[-s * .1, -s * .22], [s * .17, -s * .66]],
    hug: [[-s * .04, -s * .4], [s * .04, -s * .4]],
    cry: [[-s * .1, -s * .62], [s * .1, -s * .62]],
    wave: [[-s * .18, -s * .2], [s * .3, -s * .78]],
    point: [[-s * .16, -s * .2], [s * .34, -s * .46]],
    run: [[-s * .17, -s * .3], [s * .18, -s * .5]],
    shy: [[-s * .08, -s * .22], [s * .08, -s * .22]],
    think: [[-s * .06, -s * .56], [s * .16, -s * .2]],
    clap: [[-s * .02, -s * .42], [s * .02, -s * .42]],
  }[pose] || [[-s * .2, -s * .16], [s * .2, -s * .16]];
  const l = armL || hands[0], r = armR || hands[1];
  drawArm(ctx, s, -shX, shY, l[0], l[1], { side: -1, sleeve: '#FFF8EC', t });
  drawArm(ctx, s, shX, shY, r[0], r[1], { side: 1, sleeve: '#FFF8EC', t });

  inkShape(ctx, () => rrect(ctx, -s * .035, -s * .53, s * .07, s * .07, s * .03), SKIN, { lw: s * .02 });

  ctx.save(); ctx.translate(0, -s * .75); ctx.rotate(sway * .05);
  girlHairBack(ctx, s);
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(-s * .243, s * .02, s * .032, s * .042, 0, 0, TAU); }, SKIN, { lw: s * .02 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(s * .243, s * .02, s * .032, s * .042, 0, 0, TAU); }, SKIN, { lw: s * .02 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, s * .25, s * .245, 0, 0, TAU); }, SKIN, { lw: s * .03, shadow: { y: s * .012, blur: s * .02 } });
  girlHairFront(ctx, s, sway);
  face(ctx, s, { expr, look, sing, t, brows: true, blink: blinkAt(t + (o.phase || 0)) });
  ctx.restore();

  if (letter) {
    ctx.save(); ctx.translate(0, -s * .31); ctx.rotate(-.06);
    inkShape(ctx, () => rrect(ctx, -s * .13, -s * .09, s * .26, s * .18, s * .01), '#FFFDF6', { lw: s * .022, shadow: { y: s * .01 } });
    ctx.beginPath(); ctx.moveTo(-s * .13, -s * .09); ctx.lineTo(0, s * .012); ctx.lineTo(s * .13, -s * .09);
    ctx.strokeStyle = C.ink; ctx.lineWidth = s * .018; ctx.stroke();
    inkShape(ctx, () => heartPath(ctx, 0, s * .04, s * .026), C.coral, { lw: s * .008 });
    ctx.restore();
  }
  ctx.restore(); ctx.restore();
}

export function boy(ctx, x, y, s, o = {}) {
  const {
    expr = 'smile', sing = 0, t = 0, flip = false, rot = 0, sway = 0, bob = 0, alpha = 1,
    look = [0, 0], pose = 'stand', sit = false, armR = null, armL = null, plane = false,
  } = o;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.scale(flip ? -1 : 1, 1); ctx.rotate(rot); ctx.translate(0, bob);
  const hipY = sit ? -s * .2 : 0;
  if (!sit) { ctx.save(); ctx.globalAlpha *= .15; ctx.fillStyle = '#4A2F3A'; ctx.beginPath(); ctx.ellipse(0, 0, s * .24, s * .04, 0, 0, TAU); ctx.fill(); ctx.restore(); }

  if (sit) {
    for (const i of [-1, 1]) {
      ctx.save(); ctx.translate(i * s * .065, -s * .2); ctx.rotate(-1.2 + i * .08);
      inkShape(ctx, () => capsule(ctx, 0, 0, 0, s * .16, s * .046), SKIN, { lw: s * .026 });
      inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, s * .18, s * .072, s * .046, 0, 0, TAU); }, '#3E4A63', { lw: s * .022 });
      ctx.restore();
    }
  } else {
    for (const i of [-1, 1]) {
      ctx.save(); ctx.translate(i * s * .075, -s * .19);
      inkShape(ctx, () => capsule(ctx, 0, 0, 0, s * .14, s * .046), SKIN, { lw: s * .026 });
      inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(s * .012, s * .17, s * .075, s * .048, 0, 0, TAU); }, '#3E4A63', { lw: s * .023 });
      ctx.restore();
    }
  }

  ctx.save(); ctx.translate(0, hipY);
  inkShape(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(-s * .15, -s * .47);
    ctx.bezierCurveTo(-s * .21, -s * .33, -s * .2, -s * .18, -s * .18, -s * .1);
    ctx.quadraticCurveTo(0, -s * .05, s * .18, -s * .1);
    ctx.bezierCurveTo(s * .2, -s * .18, s * .21, -s * .33, s * .15, -s * .47);
    ctx.closePath();
  }, '#8A98E3', { lw: s * .03, shadow: { y: s * .012, blur: s * .02 } });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -s * .475, s * .135, s * .055, 0, 0, TAU); }, '#7885CF', { lw: s * .022 });
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .017; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -s * .46); ctx.lineTo(0, -s * .12); ctx.stroke();
  inkShape(ctx, () => rrect(ctx, -s * .095, -s * .27, s * .19, s * .085, s * .025), '#7885CF', { lw: s * .016 });
  ctx.save(); ctx.translate(s * .11, -s * .4); ctx.rotate(-.18);
  inkShape(ctx, () => starPath(ctx, 0, 0, s * .045, s * .02, 5), C.gold, { lw: s * .013 });
  ctx.restore();
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-s * .135, -s * .485);
    ctx.quadraticCurveTo(0, -s * .425, s * .135, -s * .485);
    ctx.quadraticCurveTo(s * .12, -s * .4, 0, -s * .42);
    ctx.quadraticCurveTo(-s * .12, -s * .4, -s * .135, -s * .485);
    ctx.closePath();
  }, '#F2727C', { lw: s * .022 });
  inkShape(ctx, () => {
    ctx.beginPath(); ctx.moveTo(s * .04, -s * .44);
    ctx.bezierCurveTo(s * .14, -s * .38 + Math.sin(t * 2) * s * .008, s * .17, -s * .3, s * .16, -s * .24);
    ctx.quadraticCurveTo(s * .08, -s * .27, s * .02, -s * .38); ctx.closePath();
  }, '#E65D6A', { lw: s * .02 });

  const shY = -s * .43, shX = s * .14;
  const hands = {
    stand: [[-s * .22, -s * .15], [s * .22, -s * .16]],
    hold: [[-s * .06, -s * .34], [s * .06, -s * .34]],
    reach: [[-s * .18, -s * .18], [s * .18, -s * .86]],
    umbrella: [[-s * .1, -s * .22], [s * .2, -s * .7]],
    hug: [[-s * .04, -s * .38], [s * .04, -s * .38]],
    wave: [[-s * .18, -s * .2], [s * .32, -s * .8]],
    point: [[-s * .15, -s * .2], [s * .36, -s * .45]],
    pat: [[-s * .12, -s * .2], [s * .3, -s * .82]],
    run: [[-s * .16, -s * .32], [s * .2, -s * .5]],
    shy: [[-s * .08, -s * .2], [s * .08, -s * .2]],
    proud: [[-s * .26, -s * .45], [s * .26, -s * .45]],
  }[pose] || [[-s * .22, -s * .15], [s * .22, -s * .16]];
  const l = armL || hands[0], r = armR || hands[1];
  drawArm(ctx, s, -shX, shY, l[0], l[1], { side: -1, sleeve: '#8A98E3', t });
  drawArm(ctx, s, shX, shY, r[0], r[1], { side: 1, sleeve: '#8A98E3', t });

  inkShape(ctx, () => rrect(ctx, -s * .035, -s * .52, s * .07, s * .07, s * .03), SKIN, { lw: s * .02 });

  ctx.save(); ctx.translate(0, -s * .745); ctx.rotate(sway * .05);
  boyHairBack(ctx, s);
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(-s * .243, s * .02, s * .032, s * .042, 0, 0, TAU); }, SKIN, { lw: s * .02 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(s * .243, s * .02, s * .032, s * .042, 0, 0, TAU); }, SKIN, { lw: s * .02 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, s * .25, s * .245, 0, 0, TAU); }, SKIN, { lw: s * .03, shadow: { y: s * .012, blur: s * .02 } });
  boyHairFront(ctx, s, sway);
  face(ctx, s, { expr, look, sing, t });
  ctx.restore();
  if (plane) { ctx.save(); ctx.translate(s * .36, -s * .42); paperPlane(ctx, 0, 0, s * .2, t, -.25); ctx.restore(); }
  ctx.restore(); ctx.restore();
}

// ---------------- props ----------------
export function paperPlane(ctx, x, y, s, t = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 2) * .04);
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-s * .5, s * .05); ctx.lineTo(s * .5, -s * .28); ctx.lineTo(s * .1, s * .34); ctx.closePath(); }, '#FFFDF6', { lw: s * .06, shadow: { y: s * .05, blur: s * .05 } });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-s * .5, s * .05); ctx.lineTo(s * .5, -s * .28); ctx.lineTo(-s * .2, s * .28); ctx.closePath(); }, '#F2E6D1', { lw: s * .06 });
  ctx.strokeStyle = 'rgba(80,50,60,.3)'; ctx.lineWidth = s * .025;
  ctx.beginPath(); ctx.moveTo(-s * .5, s * .05); ctx.lineTo(s * .1, s * .34); ctx.stroke();
  ctx.restore();
}
export function envelope(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  inkShape(ctx, () => rrect(ctx, -s * .5, -s * .34, s, s * .68, s * .03), '#FFFBF0', { lw: s * .045, shadow: { y: s * .04, blur: s * .05 } });
  ctx.beginPath(); ctx.moveTo(-s * .5, -s * .34); ctx.lineTo(0, s * .05); ctx.lineTo(s * .5, -s * .34);
  ctx.strokeStyle = C.ink; ctx.lineWidth = s * .04; ctx.lineJoin = 'round'; ctx.stroke();
  inkShape(ctx, () => heartPath(ctx, 0, s * .1, s * .06), C.coral, { lw: s * .02 });
  ctx.restore();
}
export function stamp(ctx, x, y, s, rot = 0, color = C.coral) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  inkShape(ctx, () => rrect(ctx, -s * .5, -s * .38, s, s * .76, s * .02), '#FFF6E0', { lw: s * .04 });
  inkShape(ctx, () => rrect(ctx, -s * .4, -s * .28, s * .8, s * .4, s * .01), color, { lw: s * .02 });
  inkShape(ctx, () => heartPath(ctx, 0, -s * .08, s * .12), '#FFF6E0', { lw: 0 });
  txt(ctx, 'POST', 0, s * .2, { size: s * .17, font: 'QingKe', fill: C.ink });
  ctx.restore();
}
export function crane(ctx, x, y, s, t = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const flap = Math.sin(t * 6) * .2;
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.lineTo(0, -s * .18); ctx.lineTo(s * .1, s * .12); ctx.lineTo(-s * .16, s * .16); ctx.closePath(); }, '#FFFFFF', { lw: s * .05 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -s * .18); ctx.quadraticCurveTo(s * .22, -s * .42 - flap * s, s * .5, -s * .18); ctx.quadraticCurveTo(s * .22, -s * .1, 0, -s * .02); ctx.closePath(); }, '#FFF6E7', { lw: s * .045 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-s * .05, -s * .05); ctx.quadraticCurveTo(-s * .28, -s * .3 + flap * s, -s * .45, -s * .12); ctx.quadraticCurveTo(-s * .25, -s * .05, -s * .1, s * .04); ctx.closePath(); }, '#F2E6D0', { lw: s * .045 });
  ctx.restore();
}
export function moonFace(ctx, x, y, r, rot = 0, expr = 'smile') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  inkShape(ctx, () => { ctx.beginPath(); ctx.arc(0, 0, r, .34 * Math.PI, 1.66 * Math.PI); ctx.arc(r * .34, 0, r * .82, 1.55 * Math.PI, .45 * Math.PI, true); ctx.closePath(); }, '#FFDE8A', { lw: r * .05, shadow: { y: r * .04, blur: r * .06 } });
  ctx.save(); ctx.translate(-r * .14, -r * .02); face(ctx, r * .5, { expr, look: [0, 0], t: 0 }); ctx.restore();
  ctx.restore();
}
export function origamiBird(ctx, x, y, s, t = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const flap = Math.sin(t * 9);
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s * .5, -s * .32 - flap * s * .12); ctx.lineTo(-s * .3, s * .08); ctx.closePath(); }, '#FFFDF6', { lw: s * .05 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * .5, -s * .32 + flap * s * .12); ctx.lineTo(s * .3, s * .08); ctx.closePath(); }, '#F5E9D5', { lw: s * .05 });
  inkShape(ctx, () => { ctx.beginPath(); ctx.ellipse(0, s * .02, s * .14, s * .2, 0, 0, TAU); }, '#FFF8E8', { lw: s * .045 });
  ctx.restore();
}
