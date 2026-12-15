// Shared canvas painters: gradients, lanterns, people, cats, trees and
// other little props every scene is built from. All art is drawn code.

export const PANEL_WIDTH = 600;
export const PANEL_HEIGHT = 450;

export function paintSkyGradient(ctx, stops) {
  const gradient = ctx.createLinearGradient(0, 0, 0, PANEL_HEIGHT);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
}

export function paintStars(ctx, stars, timeMs) {
  for (const star of stars) {
    const glow = 0.55 + 0.45 * Math.sin(timeMs / 700 + star.twinkle);
    ctx.save();
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function paintMoon(ctx, x, y, radius, crescent, skyColor = '#2c1a52') {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, radius * 0.4, x, y, radius * 2.6);
  halo.addColorStop(0, 'rgba(255,240,190,.5)');
  halo.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(x - radius * 3, y - radius * 3, radius * 6, radius * 6);
  ctx.fillStyle = '#ffeeb8';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(230,205,150,.55)';
  ctx.beginPath(); ctx.arc(x - radius * 0.35, y - radius * 0.2, radius * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + radius * 0.25, y + radius * 0.35, radius * 0.12, 0, Math.PI * 2); ctx.fill();
  if (crescent) {
    // Paint the shadow bite in the local sky colour so the panel stays
    // opaque and the crescent reads cleanly against the gradient.
    ctx.fillStyle = skyColor;
    ctx.beginPath();
    ctx.arc(x + radius * 0.55, y - radius * 0.25, radius * 0.88, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintLantern(ctx, x, y, radius, color, lit = true) {
  ctx.save();
  if (lit) {
    const halo = ctx.createRadialGradient(x, y, 2, x, y, radius * 3.1);
    halo.addColorStop(0, 'rgba(255,205,110,.55)');
    halo.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - radius * 3.2, y - radius * 3.2, radius * 6.4, radius * 6.4);
  }
  ctx.strokeStyle = 'rgba(40,20,60,.8)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - radius - 16); ctx.lineTo(x, y - radius); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, radius * 0.82, radius, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,30,20,.45)';
  ctx.lineWidth = 1.6;
  for (const scale of [0.35, 0.65, 0.92]) {
    ctx.beginPath();
    ctx.ellipse(x, y, radius * 0.82 * scale, radius, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#5b3418';
  ctx.fillRect(x - radius * 0.34, y - radius - 4, radius * 0.68, 6);
  ctx.fillRect(x - radius * 0.34, y + radius - 2, radius * 0.68, 6);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x, y + radius + 4); ctx.lineTo(x, y + radius + 17); ctx.stroke();
  ctx.restore();
}

export function paintStringLights(ctx, x1, y1, x2, y2, sag, bulbCount, colors, missingIndex = -1) {
  ctx.save();
  ctx.strokeStyle = 'rgba(30,16,50,.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < bulbCount; i += 1) {
    if (i === missingIndex) continue;
    const t = bulbCount === 1 ? 0.5 : i / (bulbCount - 1);
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const color = colors[i % colors.length];
    const halo = ctx.createRadialGradient(x, y + 7, 1, x, y + 7, 17);
    halo.addColorStop(0, 'rgba(255,220,140,.65)');
    halo.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 18, y - 11, 36, 36);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y + 7, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2410';
    ctx.fillRect(x - 2.4, y - 1, 4.8, 5);
  }
  ctx.restore();
}

export function paintBunting(ctx, x1, y1, x2, y2, sag, flagCount, colors) {
  ctx.save();
  ctx.strokeStyle = 'rgba(30,16,50,.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flagCount; i += 1) {
    const t = (i + 0.5) / flagCount;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(x + 10, y);
    ctx.lineTo(x, y + 21);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function paintPerson(ctx, x, y, scale, coat, hat, skin = '#f2c49b') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,.25)';
  ctx.beginPath(); ctx.ellipse(0, 52, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-13, 50); ctx.lineTo(-9, 2); ctx.quadraticCurveTo(0, -6, 9, 2);
  ctx.lineTo(13, 50); ctx.closePath(); ctx.fill();
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(0, -13, 10.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = hat;
  ctx.beginPath(); ctx.ellipse(0, -20, 16, 4.6, 0, 0, Math.PI * 2); ctx.fill();
  roundedRect(ctx, -9, -34, 18, 15, 5); ctx.fill();
  ctx.strokeStyle = coat;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-9, 8); ctx.lineTo(-18, 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, 8); ctx.lineTo(18, 28); ctx.stroke();
  ctx.restore();
}

export function paintCat(ctx, x, y, scale, fur = '#2e2440', tailUp = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(15, 8);
  if (tailUp) ctx.quadraticCurveTo(30, 2, 27, -20);
  else ctx.quadraticCurveTo(31, 12, 38, 6);
  ctx.stroke();
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(0, 4, 19, 12.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-15, -6, 10.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-23, -13); ctx.lineTo(-21, -24); ctx.lineTo(-14, -16); ctx.closePath();
  ctx.moveTo(-12, -16); ctx.lineTo(-7, -25); ctx.lineTo(-4, -14); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(-18, -7, 1.9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-11, -7, 1.9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-9, 14); ctx.lineTo(-9, 21); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, 14); ctx.lineTo(9, 21); ctx.stroke();
  ctx.restore();
}

export function paintCrate(ctx, x, y, w, h, wood = '#8a5a30') {
  ctx.save();
  ctx.fillStyle = wood;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(60,32,12,.65)';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y + h);
  ctx.moveTo(x + w, y); ctx.lineTo(x, y + h);
  ctx.stroke();
  ctx.restore();
}

export function paintJar(ctx, x, y, scale, color, lid = '#5b3418') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-11, 16);
  ctx.quadraticCurveTo(-16, -4, -8, -13);
  ctx.lineTo(8, -13);
  ctx.quadraticCurveTo(16, -4, 11, 16);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.28)';
  ctx.beginPath(); ctx.ellipse(-5, 0, 3.4, 10, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = lid;
  roundedRect(ctx, -9, -19, 18, 7, 3); ctx.fill();
  ctx.restore();
}

export function paintSignBoard(ctx, x, y, w, h, text, board = '#4a2c17', ink = '#ffe3a3') {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.3)';
  roundedRect(ctx, x + 3, y + 4, w, h, 8); ctx.fill();
  ctx.fillStyle = board;
  roundedRect(ctx, x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  roundedRect(ctx, x + 4, y + 4, w - 8, h - 8, 6); ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = `900 ${Math.round(h * 0.52)}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

export function paintWindow(ctx, x, y, w, h, lit, frame = '#3a2410') {
  ctx.save();
  ctx.fillStyle = frame;
  ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  ctx.fillStyle = lit ? '#ffd98a' : '#2c3a5e';
  ctx.fillRect(x, y, w, h);
  if (lit) {
    const halo = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 1.5);
    halo.addColorStop(0, 'rgba(255,210,120,.4)');
    halo.addColorStop(1, 'rgba(255,210,120,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - w, y - h, w * 3, h * 3);
  }
  ctx.strokeStyle = frame;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  ctx.restore();
}

export function paintPineTree(ctx, x, y, scale, green = '#1f5c46', snow = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#5b3418';
  ctx.fillRect(-4, -12, 8, 14);
  for (let tier = 0; tier < 3; tier += 1) {
    const w = 46 - tier * 11;
    const top = -78 + tier * 24;
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.moveTo(-w / 2, top + 34);
    ctx.lineTo(0, top);
    ctx.lineTo(w / 2, top + 34);
    ctx.closePath(); ctx.fill();
    if (snow) {
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath();
      ctx.moveTo(-w / 4, top + 17);
      ctx.lineTo(0, top);
      ctx.lineTo(w / 4, top + 17);
      ctx.quadraticCurveTo(0, top + 11, -w / 4, top + 17);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function paintCloud(ctx, x, y, scale, color = 'rgba(255,255,255,.9)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  for (const [cx, cy, r] of [[-26, 4, 17], [-6, -6, 23], [17, -2, 19], [34, 6, 14]]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillRect(-38, 2, 82, 15);
  ctx.restore();
}

export function paintBird(ctx, x, y, scale, color = '#26304d') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, 0);
  ctx.quadraticCurveTo(-6, -8, 0, 0);
  ctx.quadraticCurveTo(6, -8, 13, 0);
  ctx.stroke();
  ctx.restore();
}

export function paintFlower(ctx, x, y, radius, petal, center = '#ffc94d') {
  ctx.save();
  ctx.fillStyle = petal;
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius,
      radius * 0.78, radius * 0.48, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = center;
  ctx.beginPath(); ctx.arc(x, y, radius * 0.55, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
