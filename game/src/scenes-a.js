// Scenes one to three: the ember market, the harbor at dawn and a
// rooftop garden. Each painter receives the set of difference ids that
// are switched on for the twin panel; the original panel gets an empty set.

import {
  PANEL_WIDTH, PANEL_HEIGHT, paintSkyGradient, paintStars, paintMoon,
  paintLantern, paintStringLights, paintBunting, paintPerson, paintCat,
  paintCrate, paintJar, paintSignBoard, paintWindow, paintCloud,
  paintBird, paintFlower, roundedRect,
} from './paint-kit.js';
import { makeSeededRandom, scatterStars, scatterDots } from './rng.js';

const MARKET_STARS = scatterStars(makeSeededRandom(1207), 70, PANEL_WIDTH, 190);
const COBBLES = scatterDots(makeSeededRandom(733), 90, { x: 8, y: 398, w: 584, h: 44 });

function paintMarketStall(ctx, x, awningA, awningB, counter) {
  ctx.save();
  ctx.fillStyle = '#3a2145';
  ctx.fillRect(x + 8, 218, 10, 150);
  ctx.fillRect(x + 142, 218, 10, 150);
  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.beginPath();
    ctx.moveTo(x + i * 20, 196);
    ctx.lineTo(x + i * 20 + 20, 196);
    ctx.lineTo(x + i * 20 + 26, 228);
    ctx.lineTo(x + i * 20 - 6, 228);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.arc(x + i * 20 + 10, 228, 10, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = counter;
  ctx.fillRect(x, 316, 160, 56);
  ctx.fillStyle = 'rgba(255,255,255,.14)';
  ctx.fillRect(x, 316, 160, 8);
  ctx.strokeStyle = 'rgba(30,14,40,.5)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i += 1) {
    ctx.beginPath(); ctx.moveTo(x + i * 32, 320); ctx.lineTo(x + i * 32, 370); ctx.stroke();
  }
  ctx.restore();
}

function paintFruitPile(ctx, x, y, color, leaf) {
  ctx.save();
  const rows = [[0, 0, 5], [0, -15, 4], [0, -29, 3]];
  for (const [, dy, count] of rows) {
    for (let i = 0; i < count; i += 1) {
      const cx = x + (i - (count - 1) / 2) * 19;
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(cx, y + dy, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.beginPath(); ctx.arc(cx - 3.5, y + dy - 3.5, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = leaf;
      ctx.beginPath(); ctx.ellipse(cx + 4, y + dy - 10, 5, 2.6, -0.6, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

export function paintEmberMarketScene(ctx, diffs, timeMs) {
  paintSkyGradient(ctx, [[0, '#241047'], [0.45, '#5b2358'], [0.72, '#b34a4e'], [1, '#3a1c44']]);
  paintStars(ctx, MARKET_STARS, timeMs);
  paintMoon(ctx, 520, 58, 30, !diffs.has('moon-full'), '#3a1c5e');
  ctx.fillStyle = '#2c1747';
  for (const [x, w, h] of [[-10, 120, 120], [96, 90, 92], [330, 110, 104], [452, 160, 128]]) {
    ctx.fillRect(x, 236 - h, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 6, 236 - h); ctx.lineTo(x + w / 2, 208 - h); ctx.lineTo(x + w + 6, 236 - h);
    ctx.closePath(); ctx.fill();
  }
  paintWindow(ctx, 34, 150, 20, 26, true);
  paintWindow(ctx, 128, 172, 18, 24, false);
  paintWindow(ctx, 372, 158, 20, 26, true);
  paintWindow(ctx, 548, 140, 20, 26, true);
  paintStringLights(ctx, 12, 52, 300, 40, 44, 11,
    ['#ffc94d', '#ff7a45', '#5ee8b5', '#ff5d8f']);
  paintStringLights(ctx, 300, 40, 588, 58, 46, 11,
    ['#5ee8b5', '#ffc94d', '#ff5d8f', '#8ecbff'],
    diffs.has('bulb-missing') ? 4 : -1);
  paintSignBoard(ctx, 238, 96, 124, 42, diffs.has('sign-pie') ? 'PIE' : 'TEA');
  paintLantern(ctx, 92, 150, 27, diffs.has('lantern-teal') ? '#1fb6a6' : '#ff8a3d');
  paintLantern(ctx, 508, 158, 24, '#ff5d8f');
  paintLantern(ctx, 300, 168, 19, '#ffc94d');
  paintMarketStall(ctx, 22, '#e8483f', '#ffe3c2', '#6b3a63');
  paintMarketStall(ctx, 220, diffs.has('awning-blue') ? '#2f6fd0' : '#e8483f', '#ffe3c2', '#54406e');
  paintMarketStall(ctx, 418, '#1f9d8a', '#ffe3c2', '#6b3a63');
  paintFruitPile(ctx, 84, 306, diffs.has('fruit-green') ? '#7ed957' : '#ff9a3d', '#2e8b57');
  paintFruitPile(ctx, 150, 308, '#c94f7c', '#2e8b57');
  paintJar(ctx, 258, 296, 1.15, '#2f9e8f');
  paintJar(ctx, 292, 298, 1.3, '#e8b13d');
  paintJar(ctx, 330, 296, 1.1, '#c94f7c');
  paintJar(ctx, 362, 300, 0.95, '#5b7fd4');
  for (let i = 0; i < 5; i += 1) {
    paintFlower(ctx, 452 + i * 24, 300 - (i % 2) * 9, 8,
      ['#ff5d8f', '#ffc94d', '#b388ff', '#ff7a45', '#5ee8b5'][i]);
    ctx.strokeStyle = '#2e8b57';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(452 + i * 24, 306); ctx.lineTo(452 + i * 24, 322); ctx.stroke();
  }
  ctx.fillStyle = '#2a1745';
  ctx.fillRect(0, 372, PANEL_WIDTH, PANEL_HEIGHT - 372);
  ctx.fillStyle = 'rgba(255,201,77,.16)';
  for (const dot of COBBLES) {
    ctx.beginPath(); ctx.ellipse(dot.x, dot.y, dot.r * 3.4, dot.r * 1.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  paintCrate(ctx, 438, 356, 58, 44);
  paintCrate(ctx, 500, 366, 48, 36, '#7a4c26');
  if (!diffs.has('cat-gone')) paintCat(ctx, 468, 338, 1.05);
  paintPerson(ctx, 196, 330, 1.12, '#2f6fd0', '#ffc94d');
  paintPerson(ctx, 398, 336, 1.05, '#c94f7c', '#5ee8b5');
  paintPerson(ctx, 556, 342, 0.92, '#3f9d63', '#ff7a45');
  paintBunting(ctx, 22, 238, 182, 238, 20, 7, ['#ffc94d', '#ff5d8f', '#5ee8b5', '#8ecbff']);
  paintBunting(ctx, 418, 238, 578, 238, 20, 7, ['#ff7a45', '#ffc94d', '#b388ff', '#5ee8b5']);
}

function paintBoat(ctx, x, y, scale, hull, sail, stripe) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#4a2c17';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -108); ctx.stroke();
  ctx.fillStyle = sail;
  ctx.beginPath();
  ctx.moveTo(4, -104); ctx.lineTo(4, -12); ctx.lineTo(62, -12); ctx.closePath(); ctx.fill();
  if (stripe) {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = stripe;
    for (let i = 0; i < 4; i += 1) ctx.fillRect(0, -96 + i * 24, 66, 11);
    ctx.restore();
  }
  ctx.fillStyle = '#e8f2ff';
  ctx.beginPath();
  ctx.moveTo(-4, -96); ctx.lineTo(-4, -14); ctx.lineTo(-44, -14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(-58, 6); ctx.lineTo(66, 6); ctx.lineTo(48, 34); ctx.lineTo(-40, 34);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fillRect(-58, 6, 124, 6);
  ctx.restore();
}

function paintBarrel(ctx, x, y, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 19, y - 30);
  ctx.quadraticCurveTo(x - 25, y, x - 18, y + 30);
  ctx.lineTo(x + 18, y + 30);
  ctx.quadraticCurveTo(x + 25, y, x + 19, y - 30);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,22,10,.7)';
  ctx.lineWidth = 4;
  for (const dy of [-19, 0, 19]) {
    ctx.beginPath(); ctx.moveTo(x - 22, y + dy); ctx.quadraticCurveTo(x, y + dy + 5, x + 22, y + dy); ctx.stroke();
  }
  ctx.restore();
}

export function paintHarborDawnScene(ctx, diffs, timeMs) {
  paintSkyGradient(ctx, [[0, '#7fb6e8'], [0.42, '#f7c98b'], [0.62, '#ffb37a'], [1, '#2e6f9e']]);
  const sunGlow = ctx.createRadialGradient(300, 252, 8, 300, 252, 130);
  sunGlow.addColorStop(0, 'rgba(255,236,170,.95)');
  sunGlow.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(150, 110, 300, 260);
  ctx.fillStyle = '#fff0b3';
  ctx.beginPath(); ctx.arc(300, 252, 34, 0, Math.PI * 2); ctx.fill();
  paintCloud(ctx, 104, 66, 1.05, 'rgba(255,244,230,.95)');
  paintCloud(ctx, 428, 52, 0.85, 'rgba(255,238,224,.92)');
  paintCloud(ctx, 540, 112, 0.7, 'rgba(255,244,230,.9)');
  paintBird(ctx, 196, 84, 1.05);
  paintBird(ctx, 248, 108, 0.8);
  paintBird(ctx, 140, 122, 0.7);
  if (diffs.has('gull-added')) paintBird(ctx, 336, 76, 1.0);
  ctx.fillStyle = '#5b7fa6';
  ctx.beginPath();
  ctx.moveTo(0, 268); ctx.lineTo(120, 224); ctx.lineTo(240, 262); ctx.lineTo(360, 232);
  ctx.lineTo(480, 264); ctx.lineTo(600, 238); ctx.lineTo(600, 292); ctx.lineTo(0, 292);
  ctx.closePath(); ctx.fill();
  const sea = ctx.createLinearGradient(0, 282, 0, PANEL_HEIGHT);
  sea.addColorStop(0, '#3f96c4');
  sea.addColorStop(1, '#1d5c8a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 282, PANEL_WIDTH, PANEL_HEIGHT - 282);
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  const waveRandom = makeSeededRandom(991);
  for (let row = 0; row < 6; row += 1) {
    for (let i = 0; i < 9; i += 1) {
      const x = 22 + i * 66 + waveRandom() * 26 + Math.sin(timeMs / 900 + row) * 4;
      const y = 302 + row * 24 + waveRandom() * 7;
      ctx.beginPath();
      ctx.moveTo(x - 15, y);
      ctx.quadraticCurveTo(x, y - 6, x + 15, y);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255,224,150,.5)';
  for (let i = 0; i < 7; i += 1) {
    ctx.fillRect(272 + (i % 3) * 18 - i * 2, 292 + i * 21, 44 - i * 3, 5);
  }
  // Harbor houses on the left quay.
  for (const [x, wall, roof] of [[18, '#f2e3c9', '#c94f4f'], [92, '#dceef7', '#2f6fd0'], [160, '#f7d9c4', '#7a4c9e']]) {
    ctx.fillStyle = wall;
    ctx.fillRect(x, 196, 62, 92);
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(x - 6, 198); ctx.lineTo(x + 31, 164); ctx.lineTo(x + 68, 198);
    ctx.closePath(); ctx.fill();
  }
  paintWindow(ctx, 38, 220, 20, 26, true, '#6b4a2a');
  paintWindow(ctx, 112, 214, 20, 26, !diffs.has('window-dark'), '#6b4a2a');
  paintWindow(ctx, 180, 222, 20, 26, true, '#6b4a2a');
  // Lighthouse on the right rocks.
  ctx.fillStyle = '#4c5a6e';
  ctx.beginPath();
  ctx.moveTo(402, 330); ctx.lineTo(448, 282); ctx.lineTo(512, 282); ctx.lineTo(556, 330);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#f4f1e8' : '#d64545';
    const w = 54 - i * 4;
    ctx.fillRect(480 - w / 2, 272 - i * 30, w, 30);
  }
  ctx.fillStyle = '#33415c';
  ctx.fillRect(458, 104, 44, 22);
  ctx.fillStyle = diffs.has('lamp-off') ? '#5a6a82' : '#ffe98a';
  ctx.fillRect(466, 108, 28, 15);
  if (!diffs.has('lamp-off')) {
    const beam = ctx.createLinearGradient(466, 116, 300, 150);
    beam.addColorStop(0, 'rgba(255,240,170,.5)');
    beam.addColorStop(1, 'rgba(255,240,170,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(466, 108); ctx.lineTo(300, 128); ctx.lineTo(300, 178); ctx.lineTo(466, 124);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#33415c';
  ctx.beginPath();
  ctx.moveTo(452, 106); ctx.lineTo(480, 80); ctx.lineTo(508, 106); ctx.closePath(); ctx.fill();
  if (!diffs.has('flag-gone')) {
    ctx.strokeStyle = '#33415c';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(480, 80); ctx.lineTo(480, 52); ctx.stroke();
    ctx.fillStyle = '#ff7a45';
    ctx.beginPath();
    ctx.moveTo(480, 52); ctx.lineTo(508, 59); ctx.lineTo(480, 67); ctx.closePath(); ctx.fill();
  }
  paintWindow(ctx, 470, 196, 18, 24, true, '#6b4a2a');
  paintBoat(ctx, 168, 322, 1.02, '#8a4a2b', diffs.has('sail-red') ? '#e8483f' : '#fff4dc',
    diffs.has('sail-red') ? '#fff4dc' : null);
  paintBoat(ctx, 352, 348, 0.72, '#2f6f8f', '#dff2ff', null);
  // Dock foreground.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(0, 392, PANEL_WIDTH, 58);
  ctx.strokeStyle = 'rgba(50,30,12,.6)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 11; i += 1) {
    ctx.beginPath(); ctx.moveTo(i * 58, 392); ctx.lineTo(i * 58 - 14, 450); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,.12)';
  ctx.fillRect(0, 392, PANEL_WIDTH, 7);
  paintSignBoard(ctx, 222, 398, 92, 36, diffs.has('fish-sign') ? 'CRAB' : 'FISH', '#2e5c46', '#eafff2');
  paintBarrel(ctx, 96, 404, '#9a6838');
  paintBarrel(ctx, 368, 406, diffs.has('barrel-blue') ? '#2f6fd0' : '#9a6838');
  paintCrate(ctx, 428, 398, 52, 40);
  paintCat(ctx, 452, 386, 0.92, '#54406e');
  // Buoy bobbing near the dock.
  const bob = Math.sin(timeMs / 650) * 3;
  ctx.save();
  ctx.translate(522, 356 + bob);
  ctx.fillStyle = diffs.has('buoy-yellow') ? '#ffc94d' : '#e8483f';
  ctx.beginPath();
  ctx.moveTo(-17, 14); ctx.lineTo(0, -24); ctx.lineTo(17, 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-11, -2, 22, 8);
  ctx.restore();
  paintPerson(ctx, 150, 372, 0.95, '#e8b13d', '#2f6fd0');
}

function paintSunflower(ctx, x, y, scale, petal) {
  ctx.save();
  ctx.strokeStyle = '#2e8b57';
  ctx.lineWidth = 5 * scale;
  ctx.beginPath(); ctx.moveTo(x, y + 86 * scale); ctx.quadraticCurveTo(x + 6, y + 40 * scale, x, y); ctx.stroke();
  ctx.fillStyle = '#3fae6a';
  ctx.beginPath(); ctx.ellipse(x - 16 * scale, y + 52 * scale, 17 * scale, 8 * scale, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 16 * scale, y + 66 * scale, 17 * scale, 8 * scale, 0.6, 0, Math.PI * 2); ctx.fill();
  paintFlower(ctx, x, y, 21 * scale, petal, '#6b4218');
  ctx.restore();
}

function paintWateringCan(ctx, x, y, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  roundedRect(ctx, -26, -22, 52, 42, 9); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-24, -8); ctx.lineTo(-52, -30); ctx.lineTo(-44, -38); ctx.lineTo(-18, -20);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-50, -36, 10, 6, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(30, -8, 17, -1.2, 1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -24, 16, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.3)';
  ctx.fillRect(-18, -16, 9, 30);
  ctx.restore();
}

export function paintRooftopGardenScene(ctx, diffs, timeMs) {
  paintSkyGradient(ctx, [[0, '#8ecbff'], [0.55, '#cdeffd'], [1, '#ffe9c9']]);
  ctx.fillStyle = '#fff3b3';
  ctx.beginPath(); ctx.arc(66, 62, 30, 0, Math.PI * 2); ctx.fill();
  paintCloud(ctx, 210, 58, 0.9);
  paintCloud(ctx, 452, 44, 0.75);
  ctx.fillStyle = 'rgba(110,140,190,.55)';
  for (const [x, w, h] of [[-8, 84, 150], [86, 64, 112], [402, 76, 132], [492, 118, 168]]) {
    ctx.fillRect(x, 286 - h, w, h);
  }
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  const cityRandom = makeSeededRandom(4242);
  for (let i = 0; i < 42; i += 1) {
    ctx.fillRect(cityRandom() * PANEL_WIDTH, 130 + cityRandom() * 140, 7, 9);
  }
  // Laundry line across the roof.
  ctx.strokeStyle = '#5a4a6e';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(28, 104); ctx.quadraticCurveTo(220, 140, 404, 102); ctx.stroke();
  const sway = Math.sin(timeMs / 800) * 2;
  const garments = [
    [86, diffs.has('shirt-teal') ? '#1fb6a6' : '#ff8fb3', 'shirt'],
    [152, '#fff4dc', 'sheet'],
    [222, '#8ecbff', 'shirt'],
    [292, '#ffc94d', 'towel'],
    [348, '#b388ff', 'shirt'],
  ];
  for (const [x, color, kind] of garments) {
    const y = 116 + Math.sin((x / 404) * Math.PI) * 12 + sway;
    ctx.fillStyle = color;
    if (kind === 'shirt') {
      ctx.beginPath();
      ctx.moveTo(x - 14, y); ctx.lineTo(x - 26, y + 14); ctx.lineTo(x - 15, y + 22);
      ctx.lineTo(x - 15, y + 48); ctx.lineTo(x + 15, y + 48); ctx.lineTo(x + 15, y + 22);
      ctx.lineTo(x + 26, y + 14); ctx.lineTo(x + 14, y); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillRect(x - 19, y, 38, kind === 'sheet' ? 52 : 40);
      ctx.fillStyle = 'rgba(0,0,0,.08)';
      ctx.fillRect(x - 19, y + (kind === 'sheet' ? 44 : 33), 38, 6);
    }
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(x - 15, y - 6, 5, 9);
    ctx.fillRect(x + 10, y - 6, 5, 9);
  }
  // Birdhouse on its pole.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(524, 150, 8, 150);
  ctx.fillStyle = '#c94f7c';
  ctx.fillRect(500, 104, 56, 52);
  ctx.fillStyle = '#7a2c4e';
  ctx.beginPath();
  ctx.moveTo(492, 106); ctx.lineTo(528, 76); ctx.lineTo(564, 106); ctx.closePath(); ctx.fill();
  if (!diffs.has('birdhouse-hole')) {
    ctx.fillStyle = '#2c1745';
    ctx.beginPath(); ctx.arc(528, 124, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a5230';
    ctx.fillRect(518, 140, 20, 5);
    paintBird(ctx, 528, 96, 0.62, '#e85d2a');
  } else {
    paintFlower(ctx, 528, 126, 10, '#ffc94d', '#e85d2a');
  }
  // Roof floor and parapet.
  ctx.fillStyle = '#b98a63';
  ctx.fillRect(0, 368, PANEL_WIDTH, 82);
  ctx.strokeStyle = 'rgba(90,55,25,.45)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath(); ctx.moveTo(i * 72, 368); ctx.lineTo(i * 72 - 22, 450); ctx.stroke();
  }
  ctx.fillStyle = '#8a5f43';
  ctx.fillRect(0, 356, PANEL_WIDTH, 16);
  // Planters with flowers and herbs.
  for (const [x, w] of [[24, 150], [196, 150], [368, 150]]) {
    ctx.fillStyle = '#9a5638';
    ctx.fillRect(x, 322, w, 40);
    ctx.fillStyle = '#b06a42';
    ctx.fillRect(x - 4, 314, w + 8, 13);
    ctx.fillStyle = '#3fae6a';
    for (let i = 0; i < 7; i += 1) {
      ctx.beginPath();
      ctx.ellipse(x + 16 + i * (w - 28) / 6, 306 - (i % 3) * 7, 15, 10, (i % 2 ? 0.5 : -0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  paintFlower(ctx, 58, 292, 10, '#ff5d8f');
  paintFlower(ctx, 104, 284, 9, '#ffc94d');
  paintFlower(ctx, 142, 294, 10, '#b388ff');
  paintFlower(ctx, 404, 290, 10, '#ff7a45');
  paintFlower(ctx, 452, 282, 9, '#ff5d8f');
  // Tomato vine on a trellis.
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 4;
  for (const dx of [-34, 0, 34]) {
    ctx.beginPath(); ctx.moveTo(306 + dx, 322); ctx.lineTo(306 + dx * 0.55, 196); ctx.stroke();
  }
  ctx.strokeStyle = '#2e8b57';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(282, 318);
  ctx.bezierCurveTo(340, 282, 268, 244, 322, 204);
  ctx.stroke();
  const tomatoSpots = [[292, 292], [322, 272], [296, 246], [326, 228], [306, 210]];
  const shown = diffs.has('tomatoes-fewer') ? tomatoSpots.slice(0, 2) : tomatoSpots;
  for (const [x, y] of shown) {
    ctx.fillStyle = '#e8483f';
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)';
    ctx.beginPath(); ctx.arc(x - 3.5, y - 3.5, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2e8b57';
    ctx.beginPath(); ctx.ellipse(x, y - 11, 6, 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  paintSunflower(ctx, 492, 196, 1.05, diffs.has('sunflower-pink') ? '#ff8fb3' : '#ffc94d');
  paintSunflower(ctx, 548, 222, 0.82, '#ffc94d');
  paintSunflower(ctx, 42, 232, 0.9, '#ffb03d');
  if (!diffs.has('bee-gone')) {
    const beeX = 410 + Math.sin(timeMs / 420) * 9;
    const beeY = 156 + Math.cos(timeMs / 310) * 7;
    ctx.save();
    ctx.translate(beeX, beeY);
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.beginPath(); ctx.ellipse(-3, -11, 10, 5.5, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, -11, 10, 5.5, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffc94d';
    ctx.beginPath(); ctx.ellipse(0, 0, 15, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2440';
    ctx.fillRect(-6, -10, 5.5, 20);
    ctx.fillRect(4, -10, 5.5, 20);
    ctx.restore();
  }
  paintWateringCan(ctx, 108, 396, diffs.has('can-red') ? '#e8483f' : '#1f9d8a');
  // Tea table with a teapot.
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(398, 392, 92, 9);
  ctx.fillRect(410, 401, 8, 38);
  ctx.fillRect(470, 401, 8, 38);
  ctx.save();
  ctx.translate(436, 376);
  ctx.fillStyle = diffs.has('teapot-purple') ? '#8a4fd0' : '#ff8a3d';
  ctx.beginPath(); ctx.ellipse(0, 0, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-20, -4); ctx.lineTo(-38, -16); ctx.lineTo(-33, -5); ctx.lineTo(-18, 5);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = diffs.has('teapot-purple') ? '#8a4fd0' : '#ff8a3d';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(25, -2, 12, -1.2, 1.3); ctx.stroke();
  ctx.fillStyle = '#5b3418';
  ctx.beginPath(); ctx.arc(0, -17, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  paintJar(ctx, 478, 382, 0.72, '#2f9e8f');
  paintCat(ctx, 252, 398, 1.08, '#e8913d', !diffs.has('cat-tail-down'));
  paintStringLights(ctx, 16, 168, 250, 150, 30, 8, ['#ffc94d', '#ff8fb3', '#5ee8b5']);
}
