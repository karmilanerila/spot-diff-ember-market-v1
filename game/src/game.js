// Ember Market — Spot the Seven. Game state, input, HUD, timer, hints,
// scoring and the render loop that paints both panels every frame.

import { LEVELS, DIFFICULTIES, levelByIndex, totalDifferences } from './levels.js';
import { PANEL_WIDTH, PANEL_HEIGHT } from './paint-kit.js';
import { ParticleField } from './particles.js';
import {
  playFoundChime, playWrongBuzz, playHintSparkle, playWinFanfare,
  playTickWarning, playClick, setSoundEnabled, isSoundEnabled,
} from './audio.js';
import {
  loadBestScore, saveBestScore, loadClearedLevels, markLevelCleared,
} from './storage.js';

const elements = {
  leftCanvas: document.getElementById('left-panel'),
  rightCanvas: document.getElementById('right-panel'),
  leftWrap: document.getElementById('left-wrap'),
  rightWrap: document.getElementById('right-wrap'),
  foundCounter: document.getElementById('found-counter'),
  remainCounter: document.getElementById('remain-counter'),
  timer: document.getElementById('timer'),
  score: document.getElementById('score'),
  combo: document.getElementById('combo'),
  best: document.getElementById('best'),
  levelName: document.getElementById('level-name'),
  progressFill: document.getElementById('progress-fill'),
  foundDots: document.getElementById('found-dots'),
  hintButton: document.getElementById('hint-button'),
  pauseButton: document.getElementById('pause-button'),
  restartButton: document.getElementById('restart-button'),
  soundButton: document.getElementById('sound-button'),
  levelPicker: document.getElementById('level-picker'),
  message: document.getElementById('message'),
  overlay: document.getElementById('overlay'),
  overlayKicker: document.getElementById('overlay-kicker'),
  overlayTitle: document.getElementById('overlay-title'),
  overlayText: document.getElementById('overlay-text'),
  overlayStats: document.getElementById('overlay-stats'),
  overlayAction: document.getElementById('overlay-action'),
  difficultyRow: document.getElementById('difficulty-row'),
};
const leftContext = elements.leftCanvas.getContext('2d');
const rightContext = elements.rightCanvas.getContext('2d');
const particles = new ParticleField();

const state = {
  mode: 'menu', // menu | playing | paused | won | lost
  levelIndex: 0,
  difficulty: 'normal',
  foundIds: new Set(),
  score: 0,
  combo: 1,
  bestCombo: 1,
  mistakes: 0,
  hintsLeft: DIFFICULTIES.normal.hints,
  hintTargetId: null,
  hintUntilMs: 0,
  hintCooldownUntilMs: 0,
  timeLeftSeconds: LEVELS[0].timeSeconds,
  levelStartedAtMs: 0,
  wrongMarks: [],
  demoShot: false,
  cleared: loadClearedLevels(),
  best: loadBestScore(),
  lastWholeSecond: -1,
};

function currentLevel() {
  return levelByIndex(state.levelIndex);
}

function difficultySettings() {
  return DIFFICULTIES[state.difficulty];
}

function remainingCount() {
  return currentLevel().differences.length - state.foundIds.size;
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function setMessage(text, tone = '') {
  elements.message.textContent = text;
  elements.message.className = tone;
}

function refreshHud() {
  const level = currentLevel();
  const found = state.foundIds.size;
  const total = level.differences.length;
  elements.foundCounter.textContent = `${found} of ${total} found`;
  elements.remainCounter.textContent = remainingCount() === 1
    ? '1 remains' : `${remainingCount()} remain`;
  elements.timer.textContent = formatTime(state.timeLeftSeconds);
  elements.timer.classList.toggle('low', state.timeLeftSeconds <= 20 && state.mode === 'playing');
  elements.score.textContent = String(state.score);
  elements.combo.textContent = `x${state.combo}`;
  elements.best.textContent = String(Math.max(state.best, state.score));
  elements.levelName.textContent =
    `Level ${state.levelIndex + 1} of ${LEVELS.length} · ${level.name}`;
  elements.progressFill.style.width = `${total === 0 ? 0 : (found / total) * 100}%`;
  elements.foundDots.innerHTML = level.differences
    .map((diff) => `<i class="${state.foundIds.has(diff.id) ? 'on' : ''}"></i>`)
    .join('');
  const cooling = performance.now() < state.hintCooldownUntilMs;
  elements.hintButton.disabled = state.mode !== 'playing' || state.hintsLeft <= 0 || cooling;
  elements.hintButton.textContent = cooling
    ? 'Hint recharging…' : `Hint (H) · ${state.hintsLeft}`;
  elements.pauseButton.textContent = state.mode === 'paused' ? 'Resume (P)' : 'Pause (P)';
  elements.soundButton.textContent = isSoundEnabled() ? 'Sound on (M)' : 'Sound off (M)';
  for (const button of elements.levelPicker.children) {
    const index = Number(button.dataset.level);
    button.classList.toggle('current', index === state.levelIndex);
    button.classList.toggle('cleared', state.cleared.has(LEVELS[index].id));
    button.textContent = `${index + 1}. ${LEVELS[index].name.split(' ')[0]}${state.cleared.has(LEVELS[index].id) ? ' ✓' : ''}`;
  }
}

function buildLevelPicker() {
  elements.levelPicker.innerHTML = '';
  LEVELS.forEach((level, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.level = String(index);
    button.title = `${level.name} — ${level.differences.length} differences`;
    button.addEventListener('click', () => {
      playClick();
      startLevel(index, true);
    });
    elements.levelPicker.appendChild(button);
  });
}

function showOverlay({ kicker, title, text, stats = [], action, showDifficulty = false }) {
  elements.overlayKicker.textContent = kicker;
  elements.overlayTitle.textContent = title;
  elements.overlayText.textContent = text;
  elements.overlayStats.innerHTML = stats
    .map(([label, value]) => `<div><label>${label}</label><strong>${value}</strong></div>`)
    .join('');
  elements.overlayAction.textContent = action;
  elements.difficultyRow.style.display = showDifficulty ? 'flex' : 'none';
  elements.overlay.hidden = false;
}

function hideOverlay() {
  elements.overlay.hidden = true;
}

function startLevel(index, keepScore) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  const level = currentLevel();
  state.mode = 'playing';
  state.foundIds = new Set();
  state.combo = 1;
  state.bestCombo = 1;
  state.mistakes = 0;
  state.hintsLeft = difficultySettings().hints;
  state.hintTargetId = null;
  state.hintCooldownUntilMs = 0;
  state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  state.timeLeftSeconds = Math.round(level.timeSeconds * difficultySettings().timeScale);
  state.levelStartedAtMs = performance.now();
  state.lastWholeSecond = -1;
  hideOverlay();
  setMessage(`${level.tagline} Find ${level.differences.length} differences — click either picture.`);
  refreshHud();
}

function showMenu() {
  state.mode = 'menu';
  state.levelIndex = 0;
  state.foundIds = new Set(['moon-full', 'lantern-teal', 'sign-pie']);
  state.timeLeftSeconds = LEVELS[0].timeSeconds;
  showOverlay({
    kicker: 'EMBER MARKET',
    title: 'Spot the Seven',
    text: `Six twin pictures, ${totalDifferences()} quiet changes. `
      + 'Mark each difference on either panel before the lanterns burn down.',
    stats: [
      ['LEVELS', String(LEVELS.length)],
      ['DIFFERENCES', String(totalDifferences())],
      ['BEST SCORE', String(state.best)],
    ],
    action: 'Start hunting',
    showDifficulty: true,
  });
  setMessage('Pick a difficulty, then start hunting. A wrong click costs time.');
  refreshHud();
}

function winLevel() {
  state.mode = 'won';
  const level = currentLevel();
  const timeBonus = Math.ceil(state.timeLeftSeconds) * 10;
  const cleanBonus = state.mistakes === 0 ? 500 : 0;
  state.score += timeBonus + cleanBonus;
  state.cleared = markLevelCleared(level.id);
  state.best = saveBestScore(state.score);
  particles.celebrateRain(PANEL_WIDTH, PANEL_HEIGHT);
  playWinFanfare();
  const isLast = state.levelIndex >= LEVELS.length - 1;
  showOverlay({
    kicker: isLast ? 'EVERY PICTURE SOLVED' : 'LEVEL CLEAR',
    title: isLast ? 'Master of Twins!' : `${level.name} solved!`,
    text: cleanBonus > 0
      ? 'Flawless hunt — not one wrong click.'
      : `Every difference found with ${formatTime(state.timeLeftSeconds)} to spare.`,
    stats: [
      ['SCORE', String(state.score)],
      ['TIME BONUS', `+${timeBonus}`],
      ['BEST COMBO', `x${state.bestCombo}`],
      ['MISTAKES', String(state.mistakes)],
    ],
    action: isLast ? 'Play again from Level 1' : `Next: ${LEVELS[state.levelIndex + 1].name}`,
  });
  setMessage(`All ${level.differences.length} differences found. ${remainingCount()} remain.`, 'good');
  refreshHud();
}

function loseLevel() {
  state.mode = 'lost';
  state.timeLeftSeconds = 0;
  const level = currentLevel();
  showOverlay({
    kicker: 'THE LANTERNS BURNED DOWN',
    title: 'Out of time',
    text: `${remainingCount()} difference${remainingCount() === 1 ? '' : 's'} still hide in ${level.name}. `
      + 'The twin keeps its secrets — this time.',
    stats: [
      ['FOUND', `${state.foundIds.size} of ${level.differences.length}`],
      ['SCORE', String(state.score)],
      ['MISTAKES', String(state.mistakes)],
    ],
    action: 'Try this level again',
  });
  setMessage('Out of time. Restart and hunt again.', 'bad');
  refreshHud();
}

function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused';
    showOverlay({
      kicker: currentLevel().name.toUpperCase(),
      title: 'Paused',
      text: `${state.foundIds.size} of ${currentLevel().differences.length} found, `
        + `${remainingCount()} remain, ${formatTime(state.timeLeftSeconds)} on the clock.`,
      stats: [['SCORE', String(state.score)], ['HINTS LEFT', String(state.hintsLeft)]],
      action: 'Keep hunting',
    });
  } else if (state.mode === 'paused') {
    state.mode = 'playing';
    hideOverlay();
  }
  refreshHud();
}

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const now = performance.now();
  if (now < state.hintCooldownUntilMs) return;
  const unfound = currentLevel().differences.filter((diff) => !state.foundIds.has(diff.id));
  if (unfound.length === 0) return;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintTargetId = target.id;
  state.hintUntilMs = now + 2600;
  state.hintCooldownUntilMs = now + 6000;
  state.score = Math.max(0, state.score - 75);
  playHintSparkle();
  setMessage(`Hint: ${target.hint} (${state.hintsLeft} hints left)`);
  refreshHud();
}

function registerFound(diff, panelX, panelY) {
  state.foundIds.add(diff.id);
  const gained = 200 * state.combo;
  state.score += gained;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  particles.burstAt(diff.x, diff.y, 30);
  particles.popupAt(diff.x, Math.max(34, diff.y - diff.radius - 8), `+${gained}`);
  playFoundChime(state.combo);
  state.combo = Math.min(9, state.combo + 1);
  if (state.hintTargetId === diff.id) state.hintTargetId = null;
  setMessage(
    `${diff.label}. ${state.foundIds.size} of ${currentLevel().differences.length} found, `
    + `${remainingCount()} remain.`, 'good');
  refreshHud();
  if (remainingCount() === 0) {
    window.setTimeout(winLevel, 650);
  }
}

function registerWrong(panelX, panelY, wrap) {
  const penalty = difficultySettings().wrongPenaltySeconds;
  state.mistakes += 1;
  state.combo = 1;
  state.timeLeftSeconds = Math.max(0, state.timeLeftSeconds - penalty);
  state.wrongMarks.push({ x: panelX, y: panelY, untilMs: performance.now() + 700 });
  particles.popupAt(panelX, Math.max(34, panelY - 18), `-${penalty}s`, '#ff5d8f');
  playWrongBuzz();
  wrap.classList.remove('shake');
  void wrap.offsetWidth;
  wrap.classList.add('shake');
  setMessage(`No difference there — minus ${penalty} seconds. ${remainingCount()} remain.`, 'bad');
  refreshHud();
  if (state.timeLeftSeconds <= 0) loseLevel();
}

function handlePanelClick(event, canvas, wrap) {
  if (state.mode !== 'playing') return;
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * PANEL_WIDTH;
  const y = ((event.clientY - rect.top) / rect.height) * PANEL_HEIGHT;
  const hit = currentLevel().differences.find((diff) => {
    if (state.foundIds.has(diff.id)) return false;
    const dx = x - diff.x;
    const dy = y - diff.y;
    return dx * dx + dy * dy <= diff.radius * diff.radius;
  });
  if (hit) registerFound(hit, x, y);
  else registerWrong(x, y, wrap);
}

function drawFoundMarker(ctx, diff, timeMs) {
  const pulse = 1 + Math.sin(timeMs / 380 + diff.x) * 0.045;
  const radius = diff.radius * 0.82 * pulse;
  ctx.save();
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(23,13,51,.75)';
  ctx.beginPath(); ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4.4;
  ctx.strokeStyle = '#5ee8b5';
  ctx.shadowColor = 'rgba(94,232,181,.95)';
  ctx.shadowBlur = 13;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  const badgeX = diff.x + radius * 0.74;
  const badgeY = diff.y - radius * 0.74;
  ctx.fillStyle = '#5ee8b5';
  ctx.beginPath(); ctx.arc(badgeX, badgeY, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#123b2c';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(badgeX - 6, badgeY);
  ctx.lineTo(badgeX - 1.5, badgeY + 5);
  ctx.lineTo(badgeX + 6.5, badgeY - 5.5);
  ctx.stroke();
  ctx.restore();
}

function drawHintMarker(ctx, diff, timeMs) {
  const phase = (timeMs % 900) / 900;
  ctx.save();
  for (const offset of [0, 0.5]) {
    const t = (phase + offset) % 1;
    ctx.globalAlpha = 0.85 * (1 - t);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ffc94d';
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.radius * (0.45 + t * 0.85), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#ffc94d';
  ctx.font = '900 30px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(23,13,51,.85)';
  const markY = Math.max(34, diff.y - diff.radius - 12);
  ctx.strokeText('?', diff.x, markY);
  ctx.fillText('?', diff.x, markY);
  ctx.restore();
}

function drawWrongMark(ctx, mark) {
  ctx.save();
  ctx.strokeStyle = '#ff5d8f';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(255,93,143,.8)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(mark.x - 14, mark.y - 14); ctx.lineTo(mark.x + 14, mark.y + 14);
  ctx.moveTo(mark.x + 14, mark.y - 14); ctx.lineTo(mark.x - 14, mark.y + 14);
  ctx.stroke();
  ctx.restore();
}

function drawPanel(ctx, isTwin, timeMs) {
  const level = currentLevel();
  const activeDiffs = isTwin
    ? new Set(level.differences.map((diff) => diff.id))
    : new Set();
  level.paint(ctx, activeDiffs, timeMs);
  for (const diff of level.differences) {
    if (state.foundIds.has(diff.id)) drawFoundMarker(ctx, diff, timeMs);
  }
  if (state.hintTargetId && timeMs < state.hintUntilMs) {
    const target = level.differences.find((diff) => diff.id === state.hintTargetId);
    if (target && !state.foundIds.has(target.id)) drawHintMarker(ctx, target, timeMs);
  }
  for (const mark of state.wrongMarks) drawWrongMark(ctx, mark);
  particles.draw(ctx);
  if (state.mode === 'paused') {
    ctx.save();
    ctx.fillStyle = 'rgba(23,13,51,.45)';
    ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
    ctx.restore();
  }
}

let lastFrameMs = performance.now();
function frame(nowMs) {
  const deltaSeconds = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (state.mode === 'playing' && !state.demoShot) {
    state.timeLeftSeconds = Math.max(0, state.timeLeftSeconds - deltaSeconds);
    const whole = Math.ceil(state.timeLeftSeconds);
    if (whole !== state.lastWholeSecond) {
      state.lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) playTickWarning();
      refreshHud();
    }
    if (state.timeLeftSeconds <= 0 && remainingCount() > 0) loseLevel();
  }
  state.wrongMarks = state.wrongMarks.filter((mark) => nowMs < mark.untilMs);
  if (state.hintTargetId && nowMs >= state.hintUntilMs) state.hintTargetId = null;
  particles.update(deltaSeconds);
  drawPanel(leftContext, false, nowMs);
  drawPanel(rightContext, true, nowMs);
  window.requestAnimationFrame(frame);
}

function applyDemoShot(name) {
  state.demoShot = true;
  // Screenshot staging through the game's own state: ?shot=cover|harbor|
  // garden|win|menu freezes a representative moment of real gameplay.
  if (name === 'cover') {
    startLevel(0, false);
    state.foundIds = new Set(['moon-full', 'lantern-teal', 'sign-pie']);
    state.score = 1450;
    state.combo = 4;
    state.timeLeftSeconds = 96;
    setMessage('The stall sign changed its menu. 3 of 7 found, 4 remain.', 'good');
  } else if (name === 'harbor') {
    startLevel(1, false);
    state.foundIds = new Set(['sail-red', 'window-dark', 'lamp-off']);
    state.score = 980;
    state.combo = 3;
    state.timeLeftSeconds = 121;
    state.hintsLeft = 2;
    state.hintTargetId = 'buoy-yellow';
    state.hintUntilMs = performance.now() + 60000;
    setMessage('Hint: bobbing by the rocks. 3 of 8 found, 5 remain.');
  } else if (name === 'garden') {
    startLevel(2, false);
    state.foundIds = new Set(['shirt-teal', 'sunflower-pink', 'tomatoes-fewer', 'can-red']);
    state.score = 1720;
    state.combo = 5;
    state.timeLeftSeconds = 88;
    setMessage('The watering can turned red. 4 of 8 found, 4 remain.', 'good');
  } else if (name === 'win') {
    startLevel(0, false);
    state.foundIds = new Set(currentLevel().differences.map((diff) => diff.id));
    state.score = 2380;
    state.combo = 8;
    state.bestCombo = 8;
    state.timeLeftSeconds = 74;
    state.mode = 'won';
    showOverlay({
      kicker: 'LEVEL CLEAR',
      title: 'Ember Market solved!',
      text: 'Every difference found with 1:14 to spare.',
      stats: [['SCORE', '3120'], ['TIME BONUS', '+740'], ['BEST COMBO', 'x8'], ['MISTAKES', '1']],
      action: 'Next: Harbor at Dawn',
    });
    setMessage('All 7 differences found. 0 remain.', 'good');
  } else if (/^level[1-6]$/.test(name)) {
    const index = Number(name.slice(5)) - 1;
    startLevel(index, false);
    const firstThree = currentLevel().differences.slice(0, 3).map((diff) => diff.id);
    state.foundIds = new Set(firstThree);
    state.score = 1200;
    state.combo = 4;
    setMessage(`${currentLevel().name}: 3 found, ${remainingCount()} remain.`, 'good');
  } else {
    showMenu();
    return;
  }
  refreshHud();
}

function bindControls() {
  elements.leftCanvas.addEventListener('click', (event) => {
    handlePanelClick(event, elements.leftCanvas, elements.leftWrap);
  });
  elements.rightCanvas.addEventListener('click', (event) => {
    handlePanelClick(event, elements.rightCanvas, elements.rightWrap);
  });
  elements.hintButton.addEventListener('click', useHint);
  elements.pauseButton.addEventListener('click', togglePause);
  elements.restartButton.addEventListener('click', () => {
    playClick();
    startLevel(state.levelIndex, true);
  });
  elements.soundButton.addEventListener('click', () => {
    setSoundEnabled(!isSoundEnabled());
    playClick();
    refreshHud();
  });
  elements.overlayAction.addEventListener('click', () => {
    playClick();
    if (state.mode === 'menu') startLevel(0, false);
    else if (state.mode === 'paused') togglePause();
    else if (state.mode === 'won') {
      const next = state.levelIndex >= LEVELS.length - 1 ? 0 : state.levelIndex + 1;
      startLevel(next, next !== 0);
    } else if (state.mode === 'lost') startLevel(state.levelIndex, true);
  });
  for (const button of elements.difficultyRow.children) {
    button.addEventListener('click', () => {
      state.difficulty = button.dataset.difficulty;
      for (const other of elements.difficultyRow.children) {
        other.classList.toggle('chosen', other === button);
      }
      playClick();
    });
  }
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') useHint();
    else if (key === 'p' || key === 'escape') togglePause();
    else if (key === 'r') startLevel(state.levelIndex, true);
    else if (key === 'm') {
      setSoundEnabled(!isSoundEnabled());
      refreshHud();
    } else if (/^[1-6]$/.test(key)) {
      startLevel(Number(key) - 1, true);
    } else if (key === 'enter' && state.mode !== 'playing') {
      elements.overlayAction.click();
    }
  });
}

buildLevelPicker();
bindControls();
const shotName = new URLSearchParams(window.location.search).get('shot');
if (shotName) applyDemoShot(shotName);
else showMenu();
refreshHud();
window.requestAnimationFrame(frame);
