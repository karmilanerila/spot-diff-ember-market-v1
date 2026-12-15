// Confetti bursts and floating score popups drawn over both panels.

const BURST_COLORS = ['#ffc94d', '#ff7a45', '#5ee8b5', '#ff5d8f', '#8ecbff', '#fff7e8'];

export class ParticleField {
  constructor() {
    this.sparks = [];
    this.popups = [];
  }

  burstAt(x, y, count = 26) {
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 55 + Math.random() * 150;
      this.sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 60,
        life: 0.75 + Math.random() * 0.45,
        age: 0,
        size: 2.4 + Math.random() * 3.4,
        color: BURST_COLORS[i % BURST_COLORS.length],
        spin: Math.random() * Math.PI,
      });
    }
  }

  popupAt(x, y, text, color = '#5ee8b5') {
    this.popups.push({ x, y, text, color, age: 0, life: 1.15 });
  }

  celebrateRain(width, height) {
    for (let i = 0; i < 90; i += 1) {
      this.sparks.push({
        x: Math.random() * width,
        y: -10 - Math.random() * height * 0.4,
        vx: -25 + Math.random() * 50,
        vy: 90 + Math.random() * 130,
        life: 1.6 + Math.random(),
        age: 0,
        size: 2.6 + Math.random() * 3.6,
        color: BURST_COLORS[i % BURST_COLORS.length],
        spin: Math.random() * Math.PI,
      });
    }
  }

  update(deltaSeconds) {
    for (const spark of this.sparks) {
      spark.age += deltaSeconds;
      spark.x += spark.vx * deltaSeconds;
      spark.y += spark.vy * deltaSeconds;
      spark.vy += 260 * deltaSeconds;
      spark.spin += deltaSeconds * 6;
    }
    this.sparks = this.sparks.filter((spark) => spark.age < spark.life);
    for (const popup of this.popups) popup.age += deltaSeconds;
    this.popups = this.popups.filter((popup) => popup.age < popup.life);
  }

  draw(ctx) {
    for (const spark of this.sparks) {
      const fade = 1 - spark.age / spark.life;
      ctx.save();
      ctx.globalAlpha = Math.max(0, fade);
      ctx.translate(spark.x, spark.y);
      ctx.rotate(spark.spin);
      ctx.fillStyle = spark.color;
      ctx.fillRect(-spark.size / 2, -spark.size / 4, spark.size, spark.size / 2);
      ctx.restore();
    }
    for (const popup of this.popups) {
      const rise = popup.age * 42;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - popup.age / popup.life);
      ctx.font = '900 24px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(23,13,51,.85)';
      ctx.strokeText(popup.text, popup.x, popup.y - rise);
      ctx.fillStyle = popup.color;
      ctx.fillText(popup.text, popup.x, popup.y - rise);
      ctx.restore();
    }
  }

  clear() {
    this.sparks = [];
    this.popups = [];
  }

  get isEmpty() {
    return this.sparks.length === 0 && this.popups.length === 0;
  }
}
