import { W, H, C, TAU, skyGrad, radialGlow, sunRays, grain, vignette, txt, inkShape, blobPath, heartPath, rrect, starPath, cam, lerp, clamp } from './core.js';
import { girl, boy, envelope, stamp, crane, moonFace, paperPlane } from './characters.js';

window.drawFrame = (ctx, t) => {
  skyGrad(ctx, '#FFEFD9', '#FFD9C2');
  radialGlow(ctx, 500, 200, 900, 'rgba(255,250,220,ALPHA)', .8, 0);
  sunRays(ctx, 500, 200, t, { n: 20, color: 'rgba(255,255,255,.12)' });
  for (const [y, col] of [[860, '#C8E3B4'], [950, '#A9D49B']]) {
    inkShape(ctx, () => { ctx.beginPath(); ctx.moveTo(-100, y + 130); ctx.bezierCurveTo(300, y - 120, 700, y + 80, 1100, y - 40); ctx.bezierCurveTo(1500, y - 130, 1750, y + 40, 2050, y - 20); ctx.lineTo(2050, 1300); ctx.lineTo(-100, 1300); ctx.closePath(); }, col, { lw: 8 });
  }
  girl(ctx, 380, 930, 560, { expr: 'shy', pose: 'hold', letter: true, sway: Math.sin(t * 2) });
  boy(ctx, 820, 930, 560, { expr: 'happy', pose: 'stand', sway: Math.sin(t * 2 + 1) });
  girl(ctx, 1200, 930, 400, { expr: 'cry', pose: 'cry' });
  boy(ctx, 1500, 930, 400, { expr: 'angry', pose: 'point' });
  girl(ctx, 1750, 930, 380, { expr: 'dazzle', pose: 'wave' });
  txt(ctx, '《回信》', 960, 150, { size: 150, font: 'QingKe', fill: '#FFF6E7', stroke: C.ink, lw: 16, shadow: { y: 14 }, ls: 8 });
  txt(ctx, '怀疑是风，回信是你', 960, 260, { size: 42, font: 'Kuaile', fill: C.ink });
  grain(ctx, .05); vignette(ctx, .22);
};
