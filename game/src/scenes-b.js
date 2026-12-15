// Scenes four to six: a clocktower square, a desert caravan camp and
// a snowy village. Same contract as scenes-a: the twin panel's painter
// call carries the switched-on difference ids, the original carries none.

import {
  PANEL_WIDTH, PANEL_HEIGHT, paintSkyGradient, paintStars, paintMoon,
  paintLantern, paintStringLights, paintBunting, paintPerson, paintCat,
  paintCrate, paintJar, paintSignBoard, paintWindow, paintPineTree,
  paintCloud, paintBird, paintFlower, roundedRect,
} from './paint-kit.js';
import { makeSeededRandom, scatterStars, scatterDots } from './rng.js';

const SNOW_STARS = scatterStars(makeSeededRandom(2026), 64, PANEL_WIDTH, 210);
const SNOW_FLAKES = scatterDots(makeSeededRandom(5150), 80, { x: 4, y: 6, w: 592, h: 430 });

function paintClockFace(ctx, x, y, radius, hourAngle, minuteAngle) {
  ctx.save();
  ctx.fillStyle = '#fff8e6';
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5b3a1e';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#5b3a1e';
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(x + Math.sin(angle) * (radius - 9), y - Math.cos(angle) * (radius - 9),
      i % 3 === 0 ? 3.4 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#2c2440';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.sin(hourAngle) * radius * 0.52, y - Math.cos(hourAngle) * radius * 0.52);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.sin(minuteAngle) * radius * 0.78, y - Math.cos(minuteAngle) * radius * 0.78);
  ctx.stroke();
  ctx.fillStyle = '#e8483f';
  ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintStreetLamp(ctx, x, y, lit) {
  ctx.save();
  ctx.strokeStyle = '#2c3a4e';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 92); ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y); ctx.stroke();
  if (lit) {
    const halo = ctx.createRadialGradient(x, y - 104, 2, x, y - 104, 44);
    halo.addColorStop(0, 'rgba(255,222,150,.65)');
    halo.addColorStop(1, 'rgba(255,222,150,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 46, y - 150, 92, 92);
  }
  ctx.fillStyle = lit ? '#ffe98a' : '#7d8aa0';
  ctx.beginPath(); ctx.arc(x, y - 104, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c3a4e';
  ctx.beginPath();
  ctx.moveTo(x - 15, y - 112); ctx.lineTo(x, y - 126); ctx.lineTo(x + 15, y - 112);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function paintPigeon(ctx, x, y, scale, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * flip, scale);
  ctx.fillStyle = '#8d9bb5';
  ctx.beginPath(); ctx.ellipse(0, 0, 15, 10, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6e7f9e';
  ctx.beginPath();
  ctx.moveTo(-13, -3); ctx.lineTo(-27, -10); ctx.lineTo(-24, 2); ctx.lineTo(-13, 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4f9d8a';
  ctx.beginPath(); ctx.arc(13, -9, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffb03d';
  ctx.beginPath();
  ctx.moveTo(19, -10); ctx.lineTo(27, -7); ctx.lineTo(19, -5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c2436';
  ctx.beginPath(); ctx.arc(15, -11, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e86a5a';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-3, 9); ctx.lineTo(-3, 15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4, 9); ctx.lineTo(4, 15); ctx.stroke();
  ctx.restore();
}

export function paintClocktowerSquareScene(ctx, diffs, timeMs) {
  paintSkyGradient(ctx, [[0, '#6fb7e8'], [0.6, '#bfe6f7'], [1, '#ffe9c9']]);
  ctx.fillStyle = '#fff3b3';
  ctx.beginPath(); ctx.arc(540, 58, 28, 0, Math.PI * 2); ctx.fill();
  paintCloud(ctx, 108, 56, 0.95);
  paintCloud(ctx, 392, 42, 0.7);
  paintBird(ctx, 212, 74, 0.85, '#3a5a7a');
  paintBird(ctx, 262, 96, 0.65, '#3a5a7a');
  // Side buildings with shopfronts.
  for (const [x, wall, roof] of [[6, '#f2d5b8', '#b5524a'], [452, '#d9e8f2', '#4a6ea8']]) {
    ctx.fillStyle = wall;
    ctx.fillRect(x, 168, 142, 196);
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(x - 8, 170); ctx.lineTo(x + 71, 122); ctx.lineTo(x + 150, 170);
    ctx.closePath(); ctx.fill();
  }
  paintWindow(ctx, 34, 196, 24, 32, true, '#6b4a2a');
  paintWindow(ctx, 92, 196, 24, 32, false, '#6b4a2a');
  paintWindow(ctx, 480, 196, 24, 32, !diffs.has('window-dark'), '#6b4a2a');
  paintWindow(ctx, 538, 196, 24, 32, true, '#6b4a2a');
  paintSignBoard(ctx, 26, 252, 104, 38, diffs.has('bakery-sign') ? 'BOOKS' : 'BAKERY', '#7a3b2e', '#ffe9c9');
  paintSignBoard(ctx, 470, 252, 104, 38, 'FLORIST', '#2e5c46', '#eafff2');
  for (let i = 0; i < 4; i += 1) {
    paintFlower(ctx, 488 + i * 26, 318, 9, ['#ff5d8f', '#ffc94d', '#b388ff', '#ff7a45'][i]);
  }
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(472, 330, 100, 26);
  // The clocktower itself.
  ctx.fillStyle = '#e8dcc4';
  ctx.fillRect(248, 128, 104, 236);
  ctx.fillStyle = '#d9c9a8';
  for (let i = 0; i < 6; i += 1) ctx.fillRect(248, 168 + i * 34, 104, 4);
  ctx.fillStyle = '#4a6ea8';
  ctx.beginPath();
  ctx.moveTo(236, 130); ctx.lineTo(300, 52); ctx.lineTo(364, 130); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#33415c';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(300, 52); ctx.lineTo(300, 26); ctx.stroke();
  ctx.fillStyle = diffs.has('tower-flag-teal') ? '#1fb6a6' : '#e8483f';
  ctx.beginPath();
  ctx.moveTo(300, 26); ctx.lineTo(330, 33); ctx.lineTo(300, 41); ctx.closePath(); ctx.fill();
  const hour = diffs.has('clock-late') ? (7.85 / 12) * Math.PI * 2 : (4.0 / 12) * Math.PI * 2;
  const minute = diffs.has('clock-late') ? (51 / 60) * Math.PI * 2 : 0;
  paintClockFace(ctx, 300, 168, 40, hour, minute);
  paintWindow(ctx, 288, 238, 24, 36, true, '#6b4a2a');
  ctx.fillStyle = '#5b3a1e';
  ctx.beginPath();
  ctx.moveTo(276, 364); ctx.lineTo(276, 318);
  ctx.quadraticCurveTo(300, 300, 324, 318);
  ctx.lineTo(324, 364); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffc94d';
  ctx.beginPath(); ctx.arc(316, 340, 3.6, 0, Math.PI * 2); ctx.fill();
  // Banners between the buildings.
  paintBunting(ctx, 148, 150, 248, 132, 26, 5,
    diffs.has('banner-purple') ? ['#8a4fd0', '#b388ff', '#5b2a86'] : ['#e8483f', '#ffc94d', '#ff7a45']);
  paintBunting(ctx, 352, 132, 452, 150, 26, 5, ['#1f9d8a', '#ffc94d', '#ff5d8f']);
  // Plaza floor.
  ctx.fillStyle = '#cbb59a';
  ctx.fillRect(0, 364, PANEL_WIDTH, 86);
  ctx.strokeStyle = 'rgba(120,90,55,.5)';
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath(); ctx.moveTo(i * 84, 364); ctx.lineTo(i * 84 - 30, 450); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 404); ctx.lineTo(600, 404); ctx.stroke();
  // Fountain in front of the tower.
  ctx.fillStyle = '#7fa8c9';
  ctx.beginPath(); ctx.ellipse(300, 410, 86, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a8d4f0';
  ctx.beginPath(); ctx.ellipse(300, 406, 76, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8d9bb5';
  ctx.fillRect(292, 362, 16, 44);
  ctx.beginPath(); ctx.ellipse(300, 364, 30, 9, 0, 0, Math.PI * 2); ctx.fill();
  if (!diffs.has('fountain-dry')) {
    ctx.strokeStyle = 'rgba(140,210,255,.9)';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    const splash = Math.sin(timeMs / 300) * 2.4;
    for (const dx of [-24, -12, 0, 12, 24]) {
      ctx.beginPath();
      ctx.moveTo(300, 356);
      ctx.quadraticCurveTo(300 + dx * 1.5, 330 + splash, 300 + dx * 2.1, 402);
      ctx.stroke();
    }
    ctx.fillStyle = '#dff4ff';
    ctx.beginPath(); ctx.arc(300, 352, 6, 0, Math.PI * 2); ctx.fill();
  }
  paintStreetLamp(ctx, 168, 404, !diffs.has('lamp-off'));
  paintStreetLamp(ctx, 432, 404, true);
  // Bench, bicycle and pigeons.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(52, 398, 92, 9);
  ctx.fillRect(52, 380, 92, 8);
  ctx.fillRect(58, 407, 8, 24);
  ctx.fillRect(130, 407, 8, 24);
  paintPerson(ctx, 98, 352, 0.94, '#2f9e8f', '#e8483f');
  ctx.save();
  ctx.translate(492, 410);
  ctx.strokeStyle = '#2c3a4e';
  ctx.lineWidth = 4;
  for (const dx of [-30, 30]) {
    ctx.beginPath(); ctx.arc(dx, 12, 17, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = diffs.has('bike-green') ? '#1f9d63' : '#e8483f';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(-30, 12); ctx.lineTo(-6, -16); ctx.lineTo(22, -16); ctx.lineTo(30, 12);
  ctx.moveTo(-6, -16); ctx.lineTo(4, 12); ctx.lineTo(30, 12);
  ctx.stroke();
  ctx.strokeStyle = '#2c3a4e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(2, -22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -16); ctx.lineTo(28, -28); ctx.lineTo(38, -26); ctx.stroke();
  ctx.restore();
  paintPigeon(ctx, 206, 424, 0.95);
  paintPigeon(ctx, 240, 434, 0.8, -1);
  if (!diffs.has('pigeon-gone')) paintPigeon(ctx, 392, 428, 0.9);
  paintCat(ctx, 356, 398, 0.85, '#3a3a4e');
}

function paintCamel(ctx, x, y, scale, saddle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(120,70,20,.3)';
  ctx.beginPath(); ctx.ellipse(0, 58, 62, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c98d4e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const [lx, bend] of [[-38, -6], [-24, 7], [30, 6], [44, -7]]) {
    ctx.beginPath();
    ctx.moveTo(lx, 18);
    ctx.quadraticCurveTo(lx + bend, 38, lx + bend * 0.4, 56);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9a35c';
  ctx.beginPath(); ctx.ellipse(0, 0, 58, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-8, -26, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d9a35c';
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(46, -12);
  ctx.quadraticCurveTo(72, -34, 70, -62);
  ctx.stroke();
  ctx.fillStyle = '#d9a35c';
  ctx.beginPath(); ctx.ellipse(80, -66, 17, 10.5, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(66, -76); ctx.lineTo(62, -88); ctx.lineTo(72, -79); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c1c10';
  ctx.beginPath(); ctx.arc(76, -70, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#b57e3e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-56, -8);
  ctx.quadraticCurveTo(-68, 12, -62, 30);
  ctx.stroke();
  ctx.fillStyle = saddle;
  roundedRect(ctx, -30, -42, 46, 30, 6); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-24 + i * 12, -28);
    ctx.lineTo(-18 + i * 12, -37);
    ctx.lineTo(-12 + i * 12, -28);
    ctx.lineTo(-18 + i * 12, -19);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = '#7a4a20';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(88, -60); ctx.quadraticCurveTo(60, -38, 34, -30); ctx.stroke();
  ctx.restore();
}

function paintPalmTree(ctx, x, y, scale, dates) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#8a5f36';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(10, -70, 26, -128);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,55,25,.6)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-4 + i * 4.6, -16 - i * 19);
    ctx.lineTo(8 + i * 4.2, -22 - i * 19);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2e9e5b';
  ctx.lineWidth = 7;
  for (let i = 0; i < 7; i += 1) {
    const angle = Math.PI * (0.08 + i * 0.14);
    ctx.beginPath();
    ctx.moveTo(26, -130);
    ctx.quadraticCurveTo(
      26 + Math.cos(angle) * 52, -130 - Math.sin(angle) * 44,
      26 + Math.cos(angle) * 86, -118 - Math.sin(angle) * 30);
    ctx.stroke();
  }
  if (dates) {
    ctx.fillStyle = '#e8762a';
    for (const [dx, dy] of [[14, -116], [26, -110], [38, -117], [20, -104], [33, -103]]) {
      ctx.beginPath(); ctx.arc(dx, dy, 6.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

export function paintDesertCaravanScene(ctx, diffs, timeMs) {
  paintSkyGradient(ctx, [[0, '#3a2a6e'], [0.42, '#b5526e'], [0.68, '#f79a5c'], [1, '#f7c98b']]);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(112, 196, 40, 0, Math.PI * 2); ctx.fill();
  const earlyStars = scatterStars(makeSeededRandom(88), 36, PANEL_WIDTH, 130);
  paintStars(ctx, earlyStars, timeMs);
  ctx.fillStyle = '#d98d54';
  ctx.beginPath();
  ctx.moveTo(0, 268);
  ctx.quadraticCurveTo(160, 206, 330, 256);
  ctx.quadraticCurveTo(470, 296, 600, 248);
  ctx.lineTo(600, 450); ctx.lineTo(0, 450);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#eda963';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(200, 282, 400, 326);
  ctx.quadraticCurveTo(520, 352, 600, 330);
  ctx.lineTo(600, 450); ctx.lineTo(0, 450);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,95,40,.55)';
  ctx.lineWidth = 3;
  for (const [y, bend] of [[356, 26], [392, 34], [424, 28]]) {
    ctx.beginPath();
    ctx.moveTo(14, y);
    ctx.quadraticCurveTo(300, y - bend, 586, y - 8);
    ctx.stroke();
  }
  paintPalmTree(ctx, 64, 348, 1.12, !diffs.has('dates-gone'));
  paintPalmTree(ctx, 528, 356, 0.94, true);
  // Tents.
  for (const [x, y, w, h, stripe] of [
    [150, 352, 148, 104, diffs.has('tent-teal') ? '#1f9d8a' : '#c94f4f'],
    [392, 366, 128, 88, '#7a4c9e'],
  ]) {
    ctx.fillStyle = '#f2e0c2';
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w, y);
    ctx.closePath(); ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = stripe;
    for (let i = 0; i < 5; i += 1) ctx.fillRect(x + i * (w / 5), y - h, w / 10, h);
    ctx.restore();
    ctx.fillStyle = '#4a2c17';
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 20, y);
    ctx.lineTo(x + w / 2, y - h * 0.55);
    ctx.lineTo(x + w / 2 + 20, y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8a5f36';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x + w / 2, y - h); ctx.lineTo(x + w / 2, y - h - 24); ctx.stroke();
  }
  if (!diffs.has('camp-flag-gone')) {
    ctx.fillStyle = '#ffc94d';
    ctx.beginPath();
    ctx.moveTo(224, 224); ctx.lineTo(254, 231); ctx.lineTo(224, 239); ctx.closePath(); ctx.fill();
  }
  paintLantern(ctx, 196, 330, 15, diffs.has('camp-lantern-teal') ? '#1fb6a6' : '#ff8a3d');
  paintLantern(ctx, 468, 344, 14, '#ff5d8f');
  paintCamel(ctx, 322, 356, 0.98, diffs.has('saddle-blue') ? '#2f6fd0' : '#c94f7c');
  paintCamel(ctx, 96, 404, 0.66, diffs.has('small-camel-saddle') ? '#e8b13d' : '#1f9d8a');
  // Cactus with a flower, rug, jars and a well bucket.
  ctx.save();
  ctx.translate(548, 404);
  ctx.strokeStyle = '#2e8b57';
  ctx.lineCap = 'round';
  ctx.lineWidth = 21;
  ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(0, -52); ctx.stroke();
  ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(-30, -18, -30, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(28, -4, 28, -30); ctx.stroke();
  if (!diffs.has('cactus-flower-gone')) paintFlower(ctx, 0, -62, 10, '#ff5d8f', '#ffe98a');
  ctx.restore();
  ctx.save();
  ctx.translate(238, 420);
  ctx.fillStyle = diffs.has('rug-green') ? '#1f7a5c' : '#a8324e';
  ctx.beginPath();
  ctx.moveTo(-66, 12); ctx.lineTo(-44, -14); ctx.lineTo(58, -14); ctx.lineTo(78, 12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#ffe3a3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-52, 6); ctx.lineTo(-36, -8); ctx.lineTo(50, -8); ctx.lineTo(64, 6);
  ctx.closePath(); ctx.stroke();
  ctx.fillStyle = '#ffe3a3';
  for (let i = 0; i < 4; i += 1) {
    ctx.save();
    ctx.translate(-30 + i * 24, -1);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();
  }
  ctx.restore();
  paintJar(ctx, 356, 420, 1.05, '#2f9e8f');
  paintJar(ctx, 388, 424, 0.85, diffs.has('jar-purple') ? '#8a4fd0' : '#e8b13d');
  paintCrate(ctx, 420, 404, 46, 36);
  paintPerson(ctx, 286, 392, 0.92, '#f2e0c2', '#c94f4f', '#c98d5e');
  paintStringLights(ctx, 150, 268, 392, 292, 34, 8, ['#ffc94d', '#ff7a45', '#ff5d8f']);
}

function paintSnowHouse(ctx, x, y, w, h, wall, roof, wreath) {
  ctx.save();
  ctx.fillStyle = wall;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 4); ctx.lineTo(x + w / 2, y - h * 0.52); ctx.lineTo(x + w + 10, y + 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 4); ctx.lineTo(x + w / 2, y - h * 0.52); ctx.lineTo(x + w + 10, y + 4);
  ctx.lineTo(x + w - 8, y + 4); ctx.lineTo(x + w / 2, y - h * 0.52 + 15); ctx.lineTo(x + 8, y + 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5b3a1e';
  ctx.fillRect(x + w / 2 - 15, y + h - 52, 30, 52);
  ctx.fillStyle = '#ffc94d';
  ctx.beginPath(); ctx.arc(x + w / 2 + 9, y + h - 26, 3.2, 0, Math.PI * 2); ctx.fill();
  if (wreath) {
    ctx.strokeStyle = '#1f7a4e';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x + w / 2, y + h - 66, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e8483f';
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + w / 2 + Math.cos(angle) * 12, y + h - 66 + Math.sin(angle) * 12, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function paintSnowyVillageScene(ctx, diffs, timeMs) {
  paintSkyGradient(ctx, [[0, '#1c2a5e'], [0.55, '#33509e'], [1, '#7fa8d9']]);
  paintStars(ctx, SNOW_STARS, timeMs);
  paintMoon(ctx, 72, 62, 27, diffs.has('moon-crescent'), '#24356e');
  ctx.fillStyle = '#eaf4ff';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(180, 300, 360, 328);
  ctx.quadraticCurveTo(500, 348, 600, 326);
  ctx.lineTo(600, 450); ctx.lineTo(0, 450);
  ctx.closePath(); ctx.fill();
  paintSnowHouse(ctx, 36, 218, 132, 122, '#f2d5b8', '#8a4a3a', !diffs.has('wreath-gone'));
  paintSnowHouse(ctx, 238, 198, 142, 142, '#dceef7', '#4a6ea8', true);
  paintSnowHouse(ctx, 448, 224, 124, 116, '#f7d9e8', '#7a4c9e', false);
  paintWindow(ctx, 60, 248, 24, 30, true, '#6b4a2a');
  paintWindow(ctx, 128, 248, 24, 30, !diffs.has('window-dark'), '#6b4a2a');
  paintWindow(ctx, 268, 232, 24, 30, true, '#6b4a2a');
  paintWindow(ctx, 330, 232, 24, 30, true, '#6b4a2a');
  paintWindow(ctx, 476, 252, 24, 30, true, '#6b4a2a');
  paintWindow(ctx, 528, 252, 22, 30, false, '#6b4a2a');
  // Chimney smoke curls.
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  const smokePuffs = diffs.has('smoke-gone') ? [] : [[342, 128, 11], [356, 106, 15], [376, 82, 19]];
  for (const [x, y, r] of smokePuffs) {
    ctx.beginPath(); ctx.arc(x + Math.sin(timeMs / 900 + y) * 3, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#8a5a4a';
  ctx.fillRect(330, 138, 24, 34);
  // Icicles under the middle roof.
  ctx.fillStyle = 'rgba(200,235,255,.95)';
  const icicleCount = diffs.has('icicles-gone') ? 0 : 7;
  for (let i = 0; i < icicleCount; i += 1) {
    const x = 252 + i * 19;
    ctx.beginPath();
    ctx.moveTo(x, 202); ctx.lineTo(x + 9, 202); ctx.lineTo(x + 4.5, 202 + 15 + (i % 3) * 6);
    ctx.closePath(); ctx.fill();
  }
  paintPineTree(ctx, 196, 356, 1.25, '#1c5c46', true);
  paintPineTree(ctx, 414, 362, 1.1, '#1c5c46', true);
  paintPineTree(ctx, 578, 372, 0.95, '#1c5c46', true);
  if (!diffs.has('pine-star-gone')) {
    ctx.save();
    ctx.translate(196, 252);
    ctx.fillStyle = '#ffc94d';
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const angle = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const r = i % 2 === 0 ? 15 : 6.5;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  paintStringLights(ctx, 36, 238, 168, 238, 24, 7, ['#ff5d8f', '#ffc94d', '#5ee8b5', '#8ecbff']);
  paintStringLights(ctx, 448, 244, 572, 244, 24, 7, ['#ffc94d', '#ff7a45', '#b388ff', '#5ee8b5']);
  // Snowman with a scarf.
  ctx.save();
  ctx.translate(292, 392);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(0, 26, 30, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -14, 21, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -44, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c2440';
  ctx.beginPath(); ctx.arc(-5, -48, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(5, -48, 2.4, 0, Math.PI * 2); ctx.fill();
  for (const dy of [-18, -4, 12, 28]) {
    ctx.beginPath(); ctx.arc(0, dy, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#ff7a45';
  ctx.beginPath();
  ctx.moveTo(2, -44); ctx.lineTo(24, -40); ctx.lineTo(2, -37); ctx.closePath(); ctx.fill();
  ctx.fillStyle = diffs.has('scarf-teal') ? '#1fb6a6' : '#e8483f';
  roundedRect(ctx, -16, -34, 32, 10, 5); ctx.fill();
  ctx.fillRect(8, -28, 10, 26);
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -16); ctx.lineTo(-42, -34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, -16); ctx.lineTo(40, -28); ctx.stroke();
  ctx.fillStyle = '#2c2440';
  ctx.fillRect(-13, -72, 26, 6);
  ctx.fillRect(-9, -88, 18, 17);
  ctx.restore();
  // Sled with presents.
  ctx.save();
  ctx.translate(452, 414);
  ctx.strokeStyle = '#8a5a30';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-52, 22); ctx.lineTo(48, 22);
  ctx.quadraticCurveTo(64, 22, 62, 6);
  ctx.stroke();
  ctx.fillStyle = diffs.has('sled-blue') ? '#2f6fd0' : '#c94f4f';
  ctx.fillRect(-46, 6, 92, 10);
  for (const dx of [-34, 30]) ctx.fillRect(dx, 14, 7, 10);
  ctx.fillStyle = '#1f9d8a';
  ctx.fillRect(-34, -22, 30, 28);
  ctx.fillStyle = '#ffc94d';
  ctx.fillRect(-22, -22, 6, 28);
  ctx.fillRect(-34, -11, 30, 6);
  ctx.fillStyle = '#8a4fd0';
  ctx.fillRect(4, -16, 26, 22);
  ctx.fillStyle = '#ff8fb3';
  ctx.fillRect(14, -16, 5, 22);
  ctx.restore();
  paintLantern(ctx, 118, 386, 16, '#ff8a3d');
  paintLantern(ctx, 540, 392, 15, diffs.has('lantern-green') ? '#2ecc71' : '#ff5d8f');
  paintCat(ctx, 168, 414, 0.9, '#2e2440');
  paintPerson(ctx, 368, 382, 0.94, '#c94f7c', '#ffc94d');
  paintSignBoard(ctx, 36, 392, 86, 34, diffs.has('sign-cocoa') ? 'COCOA' : 'INN', '#4a2c17', '#ffe3a3');
  // Falling snow, same flakes on both panels.
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  for (const flake of SNOW_FLAKES) {
    const drift = Math.sin(timeMs / 1100 + flake.x) * 4;
    ctx.beginPath();
    ctx.arc(flake.x + drift, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fill();
  }
}
