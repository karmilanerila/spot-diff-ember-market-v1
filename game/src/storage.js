// Best scores and cleared levels, kept in localStorage when available.

const BEST_KEY = 'ember-market-best-score';
const CLEARED_KEY = 'ember-market-cleared-levels';

function readNumber(key) {
  try {
    const value = Number(window.localStorage.getItem(key));
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

export function loadBestScore() {
  return readNumber(BEST_KEY);
}

export function saveBestScore(score) {
  const best = Math.max(loadBestScore(), score);
  try {
    window.localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Private mode: the game still plays, the best just is not kept.
  }
  return best;
}

export function loadClearedLevels() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CLEARED_KEY) || '[]');
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function clearedCount(totalLevels) {
  return Math.min(totalLevels, loadClearedLevels().size);
}

export function markLevelCleared(levelId) {
  const cleared = loadClearedLevels();
  cleared.add(levelId);
  try {
    window.localStorage.setItem(CLEARED_KEY, JSON.stringify([...cleared]));
  } catch {
    // See saveBestScore: storage is a bonus, never a requirement.
  }
  return cleared;
}
