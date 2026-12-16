// STASIUN KECIL: DUA PAGI — a spot-the-difference game in three rounds.
// Two near-identical painted panels sit side by side; click a difference on
// either panel and a golden ring marks it on both. Find them all before the
// clock runs out for three stars, or keep hunting in relaxed overtime.

import { PW, PH, rr, circ, ell, line, glow, label } from './draw-helpers.js';
import { LEVELS } from './levels.js';
import { setMuted, isMuted, playFind, playWrong, playHint, playClick, playRoundClear, playFinale, playTick } from './audio.js';

const W = 1280;
const H = 720;
const PANEL_Y = 124;
const PANEL_AX = 24;
const PANEL_BX = 656;

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');

const game = {
  screen: 'title', // title | play | paused | celebrate | roundclear | finale
  round: 0,
  found: new Set(),
  score: 0,
  roundScore: 0,
  totalStars: 0,
  roundStars: 0,
  mistakes: 0,
  combo: 0,
  hintsLeft: 3,
  hintId: null,
  hintUntil: 0,
  timeLeft: 0,
  overtime: 0,
  elapsed: 0,
  message: '',
  messageUntil: 0,
  shakeA: 0,
  shakeB: 0,
  wrongMark: null,
  particles: [],
  celebrateUntil: 0,
  lastTickSecond: -1,
  hover: null,
  startedAt: 0,
};

function level() { return LEVELS[game.round]; }
function remaining() { return level().diffs.length - game.found.size; }
function now() { return performance.now() / 1000; }

function startRound(index, keepScore) {
  game.round = index;
  game.found = new Set();
  game.mistakes = 0;
  game.combo = 0;
  game.hintsLeft = level().hints;
  game.hintId = null;
  game.timeLeft = level().time;
  game.overtime = 0;
  game.elapsed = 0;
  game.roundScore = 0;
  game.roundStars = 0;
  game.wrongMark = null;
  game.particles = [];
  if (!keepScore) { game.score = 0; game.totalStars = 0; }
  game.screen = 'play';
  say(`${level().name} — temukan ${level().diffs.length} perbedaan!`, 3.2);
}

function say(text, seconds = 2.4) {
  game.message = text;
  game.messageUntil = now() + seconds;
}

function maxStars() {
  let stars = 3;
  if (game.mistakes >= 3) stars = Math.min(stars, 2);
  if (game.mistakes >= 6) stars = Math.min(stars, 1);
  if (game.overtime > 0) stars = Math.min(stars, 1);
  return stars;
}

function burst(panelX, x, y) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * 130;
    game.particles.push({
      x: panelX + x, y: PANEL_Y + y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 46,
      life: 0, ttl: 0.65 + Math.random() * 0.5,
      r: 2 + Math.random() * 3.4,
      color: ['#ffd94d', '#ffb84d', '#fff3cf', '#e9c46a'][i % 4],
    });
  }
}

function panelClick(panel, px, py) {
  if (game.screen !== 'play') return;
  const diffs = level().diffs;
  let best = null;
  let bestDist = Infinity;
  for (const d of diffs) {
    if (game.found.has(d.id)) continue;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    game.found.add(best.id);
    game.combo += 1;
    const gained = 100 + (game.combo - 1) * 25;
    game.score += gained;
    game.roundScore += gained;
    if (game.hintId === best.id) game.hintId = null;
    burst(PANEL_AX, best.x, best.y);
    burst(PANEL_BX, best.x, best.y);
    playFind(game.combo - 1);
    if (remaining() === 0) {
      const timeBonus = Math.max(0, Math.round(game.timeLeft)) * 2;
      game.score += timeBonus;
      game.roundScore += timeBonus;
      game.roundStars = maxStars();
      game.totalStars += game.roundStars;
      game.screen = 'celebrate';
      game.celebrateUntil = now() + 1.15;
      say('Semua ketemu!', 1.2);
    } else {
      say(`Ketemu! ${best.label}  +${gained}`, 2.2);
    }
  } else {
    game.mistakes += 1;
    game.combo = 0;
    game.score = Math.max(0, game.score - 25);
    game.roundScore = Math.max(0, game.roundScore - 25);
    if (game.timeLeft > 0) game.timeLeft = Math.max(0, game.timeLeft - 5);
    if (panel === 'A') game.shakeA = 1; else game.shakeB = 1;
    game.wrongMark = { panel, x: px, y: py, until: now() + 0.65 };
    playWrong();
    say('Bukan di situ — waktu berkurang 5 detik.', 1.8);
  }
}

function useHint() {
  if (game.screen !== 'play' || game.hintsLeft <= 0) return;
  const unfound = level().diffs.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hintId = pick.id;
  game.hintUntil = now() + 3;
  game.score = Math.max(0, game.score - 50);
  game.roundScore = Math.max(0, game.roundScore - 50);
  playHint();
  say('Petunjuk: lingkaran biru berkedip di kedua panel.', 2.4);
}

function togglePause() {
  if (game.screen === 'play') { game.screen = 'paused'; playClick(); }
  else if (game.screen === 'paused') { game.screen = 'play'; playClick(); }
}

function toggleMute() {
  setMuted(!isMuted());
  say(isMuted() ? 'Suara mati.' : 'Suara menyala.', 1.4);
  if (!isMuted()) playClick();
}

function advance() {
  if (game.screen === 'title') { playClick(); startRound(0, false); }
  else if (game.screen === 'roundclear') {
    playClick();
    if (game.round + 1 < LEVELS.length) startRound(game.round + 1, true);
    else { game.screen = 'finale'; playFinale(); }
  } else if (game.screen === 'finale') { playClick(); startRound(0, false); }
  else if (game.screen === 'paused') togglePause();
}

// ---- buttons -------------------------------------------------------------
function buttons() {
  if (game.screen === 'title') {
    return [{ id: 'start', x: 490, y: 520, w: 300, h: 66, text: 'MULAI BERMAIN', sub: 'Enter' }];
  }
  if (game.screen === 'roundclear') {
    const last = game.round + 1 >= LEVELS.length;
    return [{ id: 'next', x: 490, y: 500, w: 300, h: 62, text: last ? 'LIHAT HASIL AKHIR' : 'RONDE BERIKUTNYA', sub: 'Enter' }];
  }
  if (game.screen === 'finale') {
    return [{ id: 'again', x: 490, y: 520, w: 300, h: 62, text: 'MAIN LAGI', sub: 'Enter' }];
  }
  if (game.screen === 'paused') {
    return [
      { id: 'resume', x: 490, y: 386, w: 300, h: 58, text: 'LANJUTKAN', sub: 'P / Esc' },
      { id: 'restart', x: 490, y: 458, w: 300, h: 58, text: 'ULANG RONDE', sub: 'R' },
      { id: 'mute', x: 490, y: 530, w: 300, h: 58, text: isMuted() ? 'SUARA: MATI' : 'SUARA: NYALA', sub: 'M' },
    ];
  }
  if (game.screen === 'play' || game.screen === 'celebrate') {
    return [
      { id: 'hint', x: 24, y: 620, w: 196, h: 62, text: `PETUNJUK ×${game.hintsLeft}`, sub: 'H' },
      { id: 'pause', x: 236, y: 620, w: 150, h: 62, text: 'JEDA', sub: 'P' },
      { id: 'restart', x: 894, y: 620, w: 150, h: 62, text: 'ULANG', sub: 'R' },
      { id: 'mute', x: 1060, y: 620, w: 196, h: 62, text: isMuted() ? 'SUARA: MATI' : 'SUARA: NYALA', sub: 'M' },
    ];
  }
  return [];
}

function pressButton(id) {
  if (id === 'start' || id === 'next' || id === 'again') advance();
  else if (id === 'hint') useHint();
  else if (id === 'pause' || id === 'resume') togglePause();
  else if (id === 'restart') { playClick(); startRound(game.round, true); }
  else if (id === 'mute') toggleMute();
}

// ---- input ---------------------------------------------------------------
function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * W,
    y: (event.clientY - rect.top) / rect.height * H,
  };
}

canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toGameCoords(event);
  for (const b of buttons()) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  if (game.screen !== 'play') return;
  if (x >= PANEL_AX && x <= PANEL_AX + PW && y >= PANEL_Y && y <= PANEL_Y + PH) {
    panelClick('A', x - PANEL_AX, y - PANEL_Y);
  } else if (x >= PANEL_BX && x <= PANEL_BX + PW && y >= PANEL_Y && y <= PANEL_Y + PH) {
    panelClick('B', x - PANEL_BX, y - PANEL_Y);
  }
});

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = toGameCoords(event);
  game.hover = null;
  for (const b of buttons()) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) game.hover = b.id;
  }
  const overPanel = game.screen === 'play' && y >= PANEL_Y && y <= PANEL_Y + PH &&
    ((x >= PANEL_AX && x <= PANEL_AX + PW) || (x >= PANEL_BX && x <= PANEL_BX + PW));
  canvas.style.cursor = game.hover || overPanel ? 'pointer' : 'default';
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'enter') advance();
  else if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'r' && (game.screen === 'play' || game.screen === 'paused')) {
    playClick(); startRound(game.round, true);
  } else if (key === 'm') toggleMute();
});

// ---- drawing -------------------------------------------------------------
function drawBackground() {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#14323b');
  g.addColorStop(0.55, '#173d42');
  g.addColorStop(1, '#0f2a33');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.save();
  c.fillStyle = 'rgba(255,240,210,0.05)';
  for (let x = 20; x < W; x += 44)
    for (let y = 16; y < H; y += 44) {
      c.beginPath(); c.arc(x + ((y / 44) % 2) * 22, y, 2.2, 0, Math.PI * 2); c.fill();
    }
  c.restore();
}

function drawStar(cx, cy, r, filled, alpha = 1) {
  c.save();
  c.globalAlpha = alpha;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.46;
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.closePath();
  if (filled) {
    c.fillStyle = '#ffd94d';
    c.shadowColor = 'rgba(255,200,60,0.9)';
    c.shadowBlur = 12;
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = '#b98a2e';
  } else {
    c.fillStyle = 'rgba(255,255,255,0.10)';
    c.fill();
    c.strokeStyle = 'rgba(255,240,210,0.45)';
  }
  c.lineWidth = 2;
  c.stroke();
  c.restore();
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawHud(t) {
  // left: round name
  label(c, `RONDE ${game.round + 1} DARI ${LEVELS.length}`, 28, 34, 19, '#e9c46a', 'left', 'bold', 'Arial, sans-serif');
  label(c, level().name, 28, 72, 34, '#fdf3dd', 'left');
  // centre: the big remaining counter
  const pillW = 452;
  const pillX = (W - pillW) / 2;
  rr(c, pillX, 14, pillW, 86, 24);
  const pg = c.createLinearGradient(0, 14, 0, 100);
  pg.addColorStop(0, '#fdf3dd');
  pg.addColorStop(1, '#f2dfba');
  c.fillStyle = pg;
  c.shadowColor = 'rgba(0,0,0,0.45)';
  c.shadowBlur = 16;
  c.shadowOffsetY = 5;
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = '#b98a2e';
  c.lineWidth = 3;
  c.stroke();
  const rem = remaining();
  const total = level().diffs.length;
  c.save();
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  c.font = 'bold 30px Arial, sans-serif';
  c.fillStyle = '#8a6a3a';
  const leftText = 'TERSISA ';
  const midText = `${rem}`;
  const rightText = ` DARI ${total}`;
  const wLeft = c.measureText(leftText).width;
  c.font = 'bold 62px Arial, sans-serif';
  const wMid = c.measureText(midText).width;
  c.font = 'bold 30px Arial, sans-serif';
  const wRight = c.measureText(rightText).width;
  let tx = W / 2 - (wLeft + wMid + wRight) / 2;
  c.textAlign = 'left';
  c.font = 'bold 30px Arial, sans-serif';
  c.fillStyle = '#8a6a3a';
  c.fillText(leftText, tx, 60);
  tx += wLeft;
  c.font = 'bold 62px Arial, sans-serif';
  c.fillStyle = rem === 0 ? '#2a7f4f' : '#b03a2e';
  c.fillText(midText, tx, 58);
  tx += wMid;
  c.font = 'bold 30px Arial, sans-serif';
  c.fillStyle = '#8a6a3a';
  c.fillText(rightText, tx, 60);
  c.restore();
  // right: score, timer, stars
  label(c, 'SKOR', 1252, 30, 16, '#e9c46a', 'right', 'bold', 'Arial, sans-serif');
  label(c, `${game.score}`, 1252, 62, 36, '#fdf3dd', 'right', 'bold', 'Arial, sans-serif');
  const lowTime = game.timeLeft <= 30 && game.overtime === 0 && game.screen === 'play';
  const timerText = game.overtime > 0 ? `+${fmtTime(game.overtime)} SANTAI` : fmtTime(game.timeLeft);
  const timerColor = game.overtime > 0 ? '#f4a261' : (lowTime && Math.sin(t * 6) > 0 ? '#ff7a6b' : '#fdf3dd');
  label(c, timerText, 1052, 62, 36, timerColor, 'right', 'bold', 'Arial, sans-serif');
  label(c, 'WAKTU', 1052, 30, 16, '#e9c46a', 'right', 'bold', 'Arial, sans-serif');
  const potential = game.screen === 'roundclear' || game.screen === 'celebrate' ? game.roundStars : maxStars();
  for (let i = 0; i < 3; i++) drawStar(916 + i * 34, 92, 14, i < potential, 0.95);
}

function drawPanel(panel, panelX, shake, t) {
  const offset = shake > 0 ? Math.sin(t * 55) * 6 * shake : 0;
  c.save();
  c.translate(panelX + offset, PANEL_Y);
  // frame
  rr(c, -5, -5, PW + 10, PH + 10, 18);
  c.fillStyle = '#0d2229';
  c.shadowColor = 'rgba(0,0,0,0.55)';
  c.shadowBlur = 22;
  c.shadowOffsetY = 8;
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.save();
  rr(c, 0, 0, PW, PH, 13);
  c.clip();
  const altered = panel === 'B' ? new Set(level().diffs.map((d) => d.id)) : new Set();
  level().paint(c, altered);
  // hint ring (cyan, dashed, rotating) on both panels
  if (game.hintId && t < game.hintUntil) {
    const d = level().diffs.find((x) => x.id === game.hintId);
    if (d) {
      const pulse = 0.65 + 0.35 * Math.sin(t * 7);
      c.save();
      c.globalAlpha = pulse;
      c.strokeStyle = '#37e0e6';
      c.lineWidth = 5;
      c.setLineDash([13, 9]);
      c.lineDashOffset = -t * 46;
      c.shadowColor = 'rgba(55,224,230,0.95)';
      c.shadowBlur = 16;
      c.beginPath();
      c.arc(d.x, d.y, d.r * 0.95, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }
  }
  // golden rings on found differences, both panels
  for (const d of level().diffs) {
    if (!game.found.has(d.id)) continue;
    const r = d.r * 0.92 + Math.sin(t * 3.4 + d.x) * 2.6;
    c.save();
    c.strokeStyle = '#ffcf3f';
    c.lineWidth = 6;
    c.shadowColor = 'rgba(255,190,40,0.95)';
    c.shadowBlur = 18;
    c.beginPath();
    c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.stroke();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(255,248,220,0.95)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(d.x, d.y, r - 4.5, 0, Math.PI * 2);
    c.stroke();
    // check badge
    const bx = d.x + r * 0.72;
    const by = d.y - r * 0.72;
    circ(c, bx, by, 13, '#ffcf3f');
    c.strokeStyle = '#8a5f10';
    c.lineWidth = 2.4;
    c.beginPath(); c.arc(bx, by, 13, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(bx - 6, by + 0.5);
    c.lineTo(bx - 1.5, by + 5.5);
    c.lineTo(bx + 7, by - 5.5);
    c.strokeStyle = '#6b4a08';
    c.lineWidth = 3.4;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.stroke();
    c.restore();
  }
  // wrong-click X
  if (game.wrongMark && game.wrongMark.panel === panel && t < game.wrongMark.until) {
    const { x, y } = game.wrongMark;
    const fade = Math.min(1, (game.wrongMark.until - t) / 0.3);
    c.save();
    c.globalAlpha = fade;
    c.strokeStyle = '#ff5a4e';
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.shadowColor = 'rgba(255,60,50,0.8)';
    c.shadowBlur = 12;
    c.beginPath();
    c.moveTo(x - 15, y - 15); c.lineTo(x + 15, y + 15);
    c.moveTo(x + 15, y - 15); c.lineTo(x - 15, y + 15);
    c.stroke();
    c.restore();
  }
  c.restore(); // unclip
  rr(c, 0, 0, PW, PH, 13);
  c.strokeStyle = 'rgba(253,243,221,0.5)';
  c.lineWidth = 2.4;
  c.stroke();
  // A / B chip
  rr(c, 12, 12, 42, 42, 12);
  c.fillStyle = 'rgba(13,34,41,0.78)';
  c.fill();
  c.strokeStyle = 'rgba(233,196,106,0.85)';
  c.lineWidth = 2;
  c.stroke();
  label(c, panel, 33, 34, 26, '#f7ead0', 'center', 'bold', 'Arial, sans-serif');
  c.restore();
}

function drawButton(b) {
  const hovered = game.hover === b.id;
  const disabled = b.id === 'hint' && game.hintsLeft <= 0;
  rr(c, b.x, b.y, b.w, b.h, 16);
  const g = c.createLinearGradient(0, b.y, 0, b.y + b.h);
  if (disabled) { g.addColorStop(0, '#4a5a5e'); g.addColorStop(1, '#3a484c'); }
  else if (hovered) { g.addColorStop(0, '#f2b25c'); g.addColorStop(1, '#e08a3c'); }
  else { g.addColorStop(0, '#e9a13b'); g.addColorStop(1, '#c97e28'); }
  c.fillStyle = g;
  c.shadowColor = 'rgba(0,0,0,0.45)';
  c.shadowBlur = 12;
  c.shadowOffsetY = 4;
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = 'rgba(255,243,207,0.75)';
  c.lineWidth = 2;
  c.stroke();
  label(c, b.text, b.x + b.w / 2, b.y + b.h / 2 - (b.sub ? 8 : 0), b.w > 240 ? 27 : 22,
    disabled ? 'rgba(253,243,221,0.55)' : '#3a2a10', 'center', 'bold', 'Arial, sans-serif');
  if (b.sub) label(c, b.sub, b.x + b.w / 2, b.y + b.h - 15, 14, 'rgba(58,42,16,0.75)', 'center', 'bold', 'Arial, sans-serif');
}

function drawBottomBar(t) {
  for (const b of buttons()) drawButton(b);
  // progress pips in the middle
  const total = level().diffs.length;
  const pipGap = 34;
  const startX = W / 2 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i++) {
    const found = i < game.found.size;
    circ(c, startX + i * pipGap, 636, 11, found ? '#ffcf3f' : 'rgba(253,243,221,0.16)');
    c.strokeStyle = found ? '#b98a2e' : 'rgba(253,243,221,0.4)';
    c.lineWidth = 2;
    c.beginPath(); c.arc(startX + i * pipGap, 636, 11, 0, Math.PI * 2); c.stroke();
    if (found) {
      c.beginPath();
      c.moveTo(startX + i * pipGap - 5, 636);
      c.lineTo(startX + i * pipGap - 1, 640.5);
      c.lineTo(startX + i * pipGap + 6, 631);
      c.strokeStyle = '#6b4a08';
      c.lineWidth = 2.8;
      c.lineCap = 'round';
      c.stroke();
    }
  }
  const msg = t < game.messageUntil ? game.message : 'Klik perbedaan di panel mana pun — lingkaran emas menandai yang sudah ketemu.';
  label(c, msg, W / 2, 674, 21, '#f2dfba', 'center', 'normal', 'Georgia, serif');
}

function drawCard(x, y, w, h) {
  rr(c, x, y, w, h, 26);
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(20,50,59,0.96)');
  g.addColorStop(1, 'rgba(15,42,51,0.97)');
  c.fillStyle = g;
  c.shadowColor = 'rgba(0,0,0,0.6)';
  c.shadowBlur = 30;
  c.shadowOffsetY = 10;
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = 'rgba(233,196,106,0.8)';
  c.lineWidth = 2.6;
  c.stroke();
}

function drawTitle(t) {
  // the station scene, full bleed and dimmed, behind the title card
  c.save();
  c.translate(0, -86);
  c.scale(W / PW, W / PW);
  LEVELS[0].paint(c, new Set());
  c.restore();
  c.fillStyle = 'rgba(10,28,36,0.52)';
  c.fillRect(0, 0, W, H);
  drawCard(290, 74, 700, 540);
  label(c, 'STASIUN KECIL', W / 2, 152, 72, '#fdf3dd');
  label(c, 'D U A   P A G I', W / 2, 212, 34, '#e9c46a', 'center', 'bold', 'Arial, sans-serif');
  line(c, 470, 248, 810, 248, 'rgba(233,196,106,0.7)', 2.4);
  const lines = [
    'Dua gambar yang nyaris sama, berdampingan.',
    'Klik perbedaan di panel mana pun — lingkaran emas',
    'akan menandainya di kedua panel sekaligus.',
    '',
    'Tiga ronde: Stasiun Pagi (7) · Bengkel Sepeda (9)',
    'Perpustakaan Malam (11). Klik salah memakan waktu,',
    'petunjuk terbatas, dan mode santai tetap bisa tamat.',
  ];
  lines.forEach((text, i) => {
    label(c, text, W / 2, 292 + i * 31, 23, '#f2dfba', 'center', 'normal', 'Georgia, serif');
  });
  for (const b of buttons()) drawButton(b);
  label(c, 'Mouse + keyboard:  H petunjuk · P jeda · R ulang · M suara', W / 2, 668, 18, 'rgba(242,223,186,0.85)', 'center', 'normal', 'Arial, sans-serif');
}

function drawPaused() {
  c.fillStyle = 'rgba(10,28,36,0.62)';
  c.fillRect(0, 0, W, H);
  drawCard(410, 196, 460, 420);
  label(c, 'JEDA', W / 2, 272, 54, '#fdf3dd');
  label(c, 'Kereta menunggu sebentar.', W / 2, 324, 22, '#f2dfba', 'center', 'normal', 'Georgia, serif');
  for (const b of buttons()) drawButton(b);
}

function drawRoundClear(t) {
  c.fillStyle = 'rgba(10,28,36,0.45)';
  c.fillRect(0, 0, W, H);
  drawCard(340, 128, 600, 452);
  label(c, `${level().name} selesai!`, W / 2, 196, 44, '#fdf3dd');
  for (let i = 0; i < 3; i++) {
    const pop = 1 + 0.12 * Math.sin(t * 4 + i * 1.1);
    drawStar(W / 2 + (i - 1) * 92, 272, 38 * pop, i < game.roundStars);
  }
  const mins = Math.floor(game.elapsed / 60);
  const secs = Math.floor(game.elapsed % 60);
  label(c, `Waktu ${mins}:${String(secs).padStart(2, '0')}   ·   Salah klik ${game.mistakes}   ·   Skor ronde ${game.roundScore}`,
    W / 2, 348, 24, '#f2dfba', 'center', 'normal', 'Georgia, serif');
  label(c, `Skor total ${game.score}`, W / 2, 392, 30, '#e9c46a', 'center', 'bold', 'Arial, sans-serif');
  label(c, game.round + 1 < LEVELS.length
    ? `Berikutnya: ${LEVELS[game.round + 1].name} — ${LEVELS[game.round + 1].diffs.length} perbedaan.`
    : 'Semua ronde tuntas. Kereta terakhir siap berangkat.',
    W / 2, 442, 21, '#f2dfba', 'center', 'normal', 'Georgia, serif');
  for (const b of buttons()) drawButton(b);
}

function drawFinale(t) {
  c.save();
  c.translate(0, -86);
  c.scale(W / PW, W / PW);
  LEVELS[0].paint(c, new Set());
  c.restore();
  c.fillStyle = 'rgba(10,28,36,0.5)';
  c.fillRect(0, 0, W, H);
  drawCard(320, 104, 640, 500);
  label(c, 'PERJALANAN SELESAI', W / 2, 178, 46, '#fdf3dd');
  label(c, 'Tiga pagi, tiga tempat, semua perbedaan ketemu.', W / 2, 228, 22, '#f2dfba', 'center', 'normal', 'Georgia, serif');
  for (let i = 0; i < 9; i++) {
    const pop = 1 + 0.1 * Math.sin(t * 4 + i * 0.7);
    drawStar(W / 2 + (i - 4) * 62, 300, 25 * pop, i < game.totalStars);
  }
  label(c, `${game.totalStars} dari 9 bintang`, W / 2, 356, 26, '#e9c46a', 'center', 'bold', 'Arial, sans-serif');
  label(c, `SKOR AKHIR  ${game.score}`, W / 2, 418, 42, '#fdf3dd', 'center', 'bold', 'Arial, sans-serif');
  label(c, game.totalStars >= 8 ? 'Mata elang! Kondektur pun kalah teliti.'
    : game.totalStars >= 6 ? 'Teliti sekali — hampir sempurna.'
      : game.totalStars >= 4 ? 'Perjalanan yang menyenangkan. Coba lagi untuk bintang penuh?'
        : 'Santai saja, yang penting sampai. Main lagi?',
    W / 2, 472, 21, '#f2dfba', 'center', 'normal', 'Georgia, serif');
  for (const b of buttons()) drawButton(b);
}

function drawParticles(dt) {
  game.particles = game.particles.filter((p) => p.life < p.ttl);
  for (const p of game.particles) {
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 190 * dt;
    const fade = 1 - p.life / p.ttl;
    c.save();
    c.globalAlpha = Math.max(0, fade);
    circ(c, p.x, p.y, p.r * fade + 0.6, p.color);
    c.restore();
  }
}

// ---- main loop -----------------------------------------------------------
let lastFrame = performance.now();
function frame() {
  const t = now();
  const dt = Math.min(0.05, (performance.now() - lastFrame) / 1000);
  lastFrame = performance.now();

  if (game.screen === 'play') {
    game.elapsed += dt;
    if (game.timeLeft > 0) {
      game.timeLeft = Math.max(0, game.timeLeft - dt);
      const whole = Math.ceil(game.timeLeft);
      if (whole <= 10 && whole > 0 && whole !== game.lastTickSecond) {
        game.lastTickSecond = whole;
        playTick();
      }
      if (game.timeLeft === 0) say('Waktu habis — mode santai, tetap lanjut sampai ketemu semua.', 3.4);
    } else {
      game.overtime += dt;
    }
  }
  if (game.screen === 'celebrate' && t >= game.celebrateUntil) {
    game.screen = 'roundclear';
    playRoundClear(game.roundStars);
  }
  game.shakeA = Math.max(0, game.shakeA - dt * 2.6);
  game.shakeB = Math.max(0, game.shakeB - dt * 2.6);

  drawBackground();
  if (game.screen === 'title') {
    drawTitle(t);
  } else if (game.screen === 'finale') {
    drawFinale(t);
  } else {
    drawHud(t);
    drawPanel('A', PANEL_AX, game.shakeA, t);
    drawPanel('B', PANEL_BX, game.shakeB, t);
    drawBottomBar(t);
    if (game.screen === 'paused') drawPaused();
    if (game.screen === 'roundclear') drawRoundClear(t);
  }
  drawParticles(dt);
  requestAnimationFrame(frame);
}

function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();
requestAnimationFrame(frame);

// A small read-only snapshot for automated play-testing and debugging.
window.stasiunKecil = {
  snapshot() {
    return {
      screen: game.screen,
      round: game.round,
      roundName: level().name,
      found: [...game.found],
      remaining: remaining(),
      total: level().diffs.length,
      score: game.score,
      mistakes: game.mistakes,
      hintsLeft: game.hintsLeft,
      hintId: game.hintId,
      roundStars: game.roundStars,
      totalStars: game.totalStars,
      panelA: { x: PANEL_AX, y: PANEL_Y },
      panelB: { x: PANEL_BX, y: PANEL_Y },
      diffs: level().diffs.map((d) => ({ id: d.id, x: d.x, y: d.y, r: d.r })),
    };
  },
};
