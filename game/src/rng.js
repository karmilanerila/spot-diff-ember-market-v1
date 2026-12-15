// Deterministic seeded randomness: every scene paints identically on
// every visit, so the two panels differ only where a difference says so.

export function makeSeededRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function randomRange(random, low, high) {
  return low + random() * (high - low);
}

export function randomPick(random, items) {
  return items[Math.floor(random() * items.length) % items.length];
}

export function scatterStars(random, count, width, height) {
  const stars = [];
  for (let i = 0; i < count; i += 1) {
    stars.push({
      x: random() * width,
      y: random() * height,
      r: 0.8 + random() * 1.7,
      twinkle: random() * Math.PI * 2,
    });
  }
  return stars;
}

export function shuffleWithSeed(items, seed) {
  const random = makeSeededRandom(seed);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function scatterDots(random, count, box) {
  const dots = [];
  for (let i = 0; i < count; i += 1) {
    dots.push({
      x: box.x + random() * box.w,
      y: box.y + random() * box.h,
      r: 1 + random() * 2.4,
    });
  }
  return dots;
}
