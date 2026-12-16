// Round 3 scene: Perpustakaan Malam — a lamplit library at night.
// paintLibrary(c, v) draws one panel; v holds the altered difference ids.

import { PW, PH, rr, circ, ell, line, poly, vGrad, glow, softShadow, label, speckle, seededRandom, drawClock, drawCat, woodPlanks } from './draw-helpers.js';

const BOOK_COLS = ['#8c3b2e', '#2a6f6a', '#c98f2e', '#31517d', '#6d4a7e', '#4c7d3e', '#a44a4a', '#2f5d8a', '#b97f42', '#5d7d4a'];

function drawBookshelf(c, x, w, seed, specialBook) {
  // carcass
  c.fillStyle = '#4a3423';
  c.fillRect(x, 30, w, 356);
  c.fillStyle = '#5d4230';
  c.fillRect(x + 6, 36, w - 12, 344);
  const rnd = seededRandom(seed);
  for (let row = 0; row < 4; row++) {
    const top = 48 + row * 84;
    const base = top + 66;
    c.save();
    c.beginPath(); c.rect(x + 8, top - 6, w - 16, 76); c.clip();
    let bx = x + 12;
    while (bx < x + w - 24) {
      const bw = 10 + rnd() * 9;
      const bh = 44 + rnd() * 18;
      const col = BOOK_COLS[Math.floor(rnd() * BOOK_COLS.length)];
      const lean = rnd() < 0.08 ? (rnd() - 0.5) * 0.22 : 0;
      c.save();
      c.translate(bx + bw / 2, base);
      c.rotate(lean);
      rr(c, -bw / 2, -bh, bw, bh, 2);
      c.fillStyle = col; c.fill();
      c.fillStyle = 'rgba(255,240,210,0.8)';
      c.fillRect(-bw / 2 + 2, -bh + 6, bw - 4, 2.6);
      c.fillRect(-bw / 2 + 2, -12, bw - 4, 2.6);
      c.fillStyle = 'rgba(0,0,0,0.22)';
      c.fillRect(bw / 2 - 3, -bh, 3, bh);
      c.restore();
      bx += bw + 1.6;
      if (rnd() < 0.1) { // small gap with a horizontal stack
        const sw = 26;
        for (let s = 0; s < 3; s++) {
          rr(c, bx, base - 9 - s * 9, sw, 8, 2);
          c.fillStyle = BOOK_COLS[Math.floor(rnd() * BOOK_COLS.length)]; c.fill();
        }
        bx += sw + 4;
      }
    }
    c.restore();
    // shelf board
    c.fillStyle = '#6b4a30';
    c.fillRect(x + 4, base, w - 8, 9);
    c.fillStyle = 'rgba(255,225,180,0.22)';
    c.fillRect(x + 4, base, w - 8, 2.6);
  }
  // the one book that changes colour (difference, left shelf only)
  if (specialBook !== null) {
    const bx = 88;
    const base = 48 + 84 + 66;
    rr(c, bx, base - 54, 17, 54, 2);
    c.fillStyle = specialBook; c.fill();
    c.fillStyle = 'rgba(255,240,210,0.9)';
    c.fillRect(bx + 2.5, base - 47, 12, 3);
    c.fillRect(bx + 2.5, base - 13, 12, 3);
    label(c, '★', bx + 8.5, base - 30, 12, '#f7ead0');
  }
  // cornice
  c.fillStyle = '#3c2a1c';
  c.fillRect(x - 3, 24, w + 6, 12);
  c.fillStyle = 'rgba(255,225,180,0.18)';
  c.fillRect(x - 3, 24, w + 6, 3);
}

function drawSparkleStar(c, x, y, r, color) {
  c.save();
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y - r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y);
  c.quadraticCurveTo(x, y, x, y - r);
  c.fill();
  c.restore();
}

export function paintLibrary(c, v) {
  // ---- night wall and floor ----
  vGrad(c, 0, 0, PW, 392, [[0, '#1d2b45'], [0.6, '#24365a'], [1, '#2c4066']]);
  speckle(c, 909, 0, 0, PW, 392, 60, '#101a2e', 0.4, 2);
  // damask dots on the exposed wall
  c.save();
  c.fillStyle = 'rgba(190,205,235,0.13)';
  for (let gx = 168; gx < 444; gx += 34)
    for (let gy = 26; gy < 380; gy += 34) {
      c.beginPath(); c.arc(gx + ((gy / 34) % 2) * 17, gy, 2.6, 0, Math.PI * 2); c.fill();
    }
  c.restore();
  woodPlanks(c, 0, 386, PW, PH - 386, '#5d4230', 'rgba(35,22,14,0.6)', 4);
  c.fillStyle = '#3c2a1c';
  c.fillRect(0, 378, PW, 10);
  // rug
  ell(c, 300, 444, 208, 26, '#5d2f45');
  ell(c, 300, 444, 184, 21, '#7a3d55');
  ell(c, 300, 444, 150, 16, '#96607a');
  ell(c, 300, 444, 104, 11, '#5d2f45');
  c.save();
  c.strokeStyle = 'rgba(233,196,106,0.65)';
  c.lineWidth = 2;
  c.beginPath(); c.ellipse(300, 444, 168, 19, 0, 0, Math.PI * 2); c.stroke();
  c.restore();

  // ---- bookshelves ----
  drawBookshelf(c, 12, 140, 111, v.has('book') ? '#31517d' : '#b03a2e');
  drawBookshelf(c, 448, 140, 222, null);

  // ---- arched window with moon and stars ----
  c.save();
  c.beginPath();
  c.moveTo(232, 306); c.lineTo(232, 132);
  c.arc(300, 132, 68, Math.PI, 0);
  c.lineTo(368, 306); c.closePath();
  const ng = c.createLinearGradient(0, 60, 0, 306);
  ng.addColorStop(0, '#0e1a33'); ng.addColorStop(0.7, '#1b2f55'); ng.addColorStop(1, '#2c4470');
  c.fillStyle = ng; c.fill();
  c.clip();
  const rndStars = seededRandom(606);
  for (let i = 0; i < 70; i++) {
    const sx = 236 + rndStars() * 128;
    const sy = 66 + rndStars() * 230;
    c.save();
    c.globalAlpha = 0.35 + rndStars() * 0.6;
    circ(c, sx, sy, 0.8 + rndStars() * 1.5, '#eef3ff');
    c.restore();
  }
  // rooftops and a far tower
  poly(c, [[226, 306], [226, 272], [262, 252], [300, 272], [300, 306]], '#101c33');
  poly(c, [[296, 306], [296, 280], [334, 260], [374, 280], [374, 306]], '#0c1628');
  c.fillStyle = '#0c1628';
  c.fillRect(338, 214, 17, 62);
  poly(c, [[334, 216], [346, 196], [359, 216]], '#0c1628');
  for (const [wx, wy] of [[252, 284], [276, 292], [318, 290], [344, 236], [346, 256]]) {
    glow(c, wx, wy, 13, 'rgba(255,205,110,1)', 0.7);
    c.fillStyle = '#ffd98c';
    c.fillRect(wx - 3, wy - 4, 6, 8);
  }
  // moon (difference: full / crescent)
  glow(c, 290, 122, 74, 'rgba(220,232,255,1)', 0.55);
  circ(c, 290, 122, 31, '#f4ecd2');
  circ(c, 279, 112, 6, 'rgba(200,188,155,0.55)');
  circ(c, 300, 134, 4.6, 'rgba(200,188,155,0.5)');
  circ(c, 296, 108, 3.6, 'rgba(200,188,155,0.45)');
  if (v.has('moon')) {
    circ(c, 306, 114, 27, '#16294c');
  }
  // bright star cluster (difference: three / one)
  if (v.has('stars')) {
    drawSparkleStar(c, 348, 86, 9, 'rgba(238,243,255,0.85)');
  } else {
    drawSparkleStar(c, 336, 70, 11, '#ffffff');
    drawSparkleStar(c, 356, 92, 9, '#ffeec2');
    drawSparkleStar(c, 342, 112, 8, '#dfeaff');
  }
  c.restore();
  c.beginPath();
  c.moveTo(232, 306); c.lineTo(232, 132);
  c.arc(300, 132, 68, Math.PI, 0);
  c.lineTo(368, 306); c.closePath();
  c.strokeStyle = '#4a3423'; c.lineWidth = 8; c.stroke();
  line(c, 300, 66, 300, 306, '#4a3423', 5);
  line(c, 232, 190, 368, 190, '#4a3423', 5);
  line(c, 232, 250, 368, 250, '#4a3423', 5);
  // sill with a tiny potted herb
  c.fillStyle = '#5d4230';
  c.fillRect(224, 304, 152, 10);
  // curtains
  for (const sgn of [-1, 1]) {
    const cx = sgn < 0 ? 238 : 362;
    c.beginPath();
    c.moveTo(cx - sgn * 16, 78);
    c.quadraticCurveTo(cx + sgn * 14, 190, cx + sgn * 6, 300);
    c.lineTo(cx - sgn * 20, 300);
    c.quadraticCurveTo(cx - sgn * 12, 190, cx - sgn * 26, 96);
    c.closePath();
    c.fillStyle = '#6d3550'; c.fill();
    c.strokeStyle = 'rgba(60,25,42,0.65)'; c.lineWidth = 2.2;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(cx - sgn * (18 - i * 9), 88);
      c.quadraticCurveTo(cx + sgn * (2 - i * 7), 190, cx - sgn * (12 - i * 8), 296);
      c.stroke();
    }
    circ(c, cx - sgn * 4, 236, 5, '#e9c46a'); // tie-back
  }
  line(c, 216, 74, 384, 74, '#8a6a3a', 5);
  circ(c, 214, 74, 7, '#e9c46a');
  circ(c, 386, 74, 7, '#e9c46a');

  // ---- clock above the window (difference) ----
  drawClock(c, 300, 38, 24, 9, v.has('clock') ? 35 : 5, '#4a3423', '#fdf6e3');

  // ---- fairy lights along the shelves ----
  c.save();
  for (const [x0, x1] of [[8, 156], [444, 592]]) {
    c.beginPath();
    c.moveTo(x0, 26);
    c.quadraticCurveTo((x0 + x1) / 2, 52, x1, 26);
    c.strokeStyle = 'rgba(20,16,12,0.8)'; c.lineWidth = 1.8; c.stroke();
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * 52 + t * t * 26;
      glow(c, x, y + 6, 15, 'rgba(255,210,130,1)', 0.65);
      circ(c, x, y + 6, 3.6, '#ffe2a0');
    }
  }
  c.restore();

  // ---- hanging plant, right shelf (difference: flowers / none) ----
  line(c, 540, 30, 540, 118, 'rgba(30,24,18,0.85)', 2.6);
  c.save();
  const rndLeaf = seededRandom(88);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const len = 20 + rndLeaf() * 22;
    const ex = 540 + Math.cos(a) * len;
    const ey = 140 + Math.sin(a) * len * 0.72 + (Math.sin(a) > 0 ? 12 : 0);
    line(c, 540, 140, ex, ey, '#3e6b34', 3);
    ell(c, ex, ey, 8.5, 4.6, i % 2 ? '#4c7d3e' : '#5d8f47', a);
  }
  if (!v.has('plant')) {
    for (const [fx, fy] of [[516, 126], [540, 112], [564, 128], [528, 152], [556, 154]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circ(c, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4.6, '#e88ca0');
      }
      circ(c, fx, fy, 3.2, '#ffd94d');
    }
  }
  poly(c, [[522, 138], [558, 138], [550, 168], [530, 168]], '#8c5a48');
  rr(c, 519, 132, 42, 11, 4);
  c.fillStyle = '#a06a52'; c.fill();
  c.restore();

  // ---- ladder leaning on the right shelf ----
  c.save();
  softShadow(c, 428, 440, 34, 8, 0.3);
  line(c, 404, 436, 448, 128, '#8a5f3d', 8);
  line(c, 436, 436, 476, 128, '#8a5f3d', 8);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const y = 420 - t * 272;
    line(c, 408 + t * 42, y, 440 + t * 42, y, '#a9744f', 6.4);
  }
  c.restore();

  // ---- armchair with cat and cushion (two differences) ----
  c.save();
  softShadow(c, 130, 446, 84, 11, 0.38);
  // back
  rr(c, 62, 296, 136, 118, 30);
  const ag = c.createLinearGradient(0, 296, 0, 414);
  ag.addColorStop(0, '#7a3d55'); ag.addColorStop(1, '#5d2f45');
  c.fillStyle = ag; c.fill();
  rr(c, 78, 310, 104, 92, 24);
  c.fillStyle = 'rgba(255,220,230,0.10)'; c.fill();
  // button tufting
  c.fillStyle = 'rgba(40,18,30,0.55)';
  for (const [tx, ty] of [[104, 336], [130, 330], [156, 336], [104, 364], [130, 358], [156, 364]]) {
    c.beginPath(); c.arc(tx, ty, 3.2, 0, Math.PI * 2); c.fill();
  }
  // arms
  ell(c, 66, 386, 24, 40, '#6d3550');
  ell(c, 194, 386, 24, 40, '#6d3550');
  ell(c, 66, 356, 22, 15, '#86506c');
  ell(c, 194, 356, 22, 15, '#86506c');
  // seat
  rr(c, 76, 388, 108, 34, 14);
  c.fillStyle = '#86506c'; c.fill();
  // legs
  c.fillStyle = '#3c2a1c';
  c.fillRect(80, 420, 11, 24);
  c.fillRect(170, 420, 11, 24);
  // cushion (difference: mustard / plum)
  c.save();
  c.translate(162, 362); c.rotate(0.16);
  rr(c, -24, -24, 48, 48, 13);
  c.fillStyle = v.has('cushion') ? '#6d4a7e' : '#e0a83b'; c.fill();
  rr(c, -16, -16, 32, 32, 9);
  c.strokeStyle = 'rgba(90,55,20,0.45)'; c.lineWidth = 2.4; c.stroke();
  circ(c, 0, 0, 4, 'rgba(90,55,20,0.55)');
  c.restore();
  drawCat(c, 112, 376, 0.92, '#767284', !v.has('cat'));
  c.restore();

  // ---- reading table: lamp, open book, candles, teapot ----
  c.save();
  softShadow(c, 306, 452, 128, 11, 0.38);
  // table body
  rr(c, 196, 372, 220, 16, 6);
  const tg = c.createLinearGradient(0, 372, 0, 388);
  tg.addColorStop(0, '#7d5636'); tg.addColorStop(1, '#5d3f27');
  c.fillStyle = tg; c.fill();
  c.fillStyle = '#4a3423';
  c.fillRect(210, 388, 13, 56);
  c.fillRect(390, 388, 13, 56);
  c.fillRect(210, 424, 193, 9);
  // drawer
  rr(c, 268, 392, 76, 24, 4);
  c.fillStyle = '#6b4a30'; c.fill();
  circ(c, 306, 404, 4.4, '#e9c46a');

  // lamp (difference: lit / dark)
  const lampOn = !v.has('lamp');
  if (lampOn) glow(c, 240, 322, 96, 'rgba(255,205,110,1)', 0.8);
  ell(c, 240, 372, 24, 7, '#3c4048');
  line(c, 240, 372, 240, 330, '#3c4048', 6);
  poly(c, [[214, 332], [266, 332], [254, 294], [226, 294]], lampOn ? '#f2b25c' : '#7a7f88');
  poly(c, [[226, 294], [254, 294], [250, 284], [230, 284]], lampOn ? '#d98e3b' : '#62676f');
  ell(c, 240, 332, 26, 5.5, lampOn ? '#ffe2a0' : '#565b63');
  if (lampOn) {
    c.save(); c.globalAlpha = 0.35;
    poly(c, [[218, 334], [262, 334], [306, 376], [178, 376]], '#ffd98c');
    c.restore();
  }

  // open book (difference: sun / moon doodle)
  c.save();
  softShadow(c, 318, 376, 52, 7, 0.3);
  poly(c, [[318, 350], [278, 340], [274, 368], [318, 376]], '#8c3b2e');
  poly(c, [[318, 350], [358, 340], [362, 368], [318, 376]], '#7a3226');
  poly(c, [[318, 348], [282, 339], [279, 364], [318, 371]], '#fdf3dd');
  poly(c, [[318, 348], [354, 339], [357, 364], [318, 371]], '#f7ead0');
  line(c, 318, 348, 318, 371, 'rgba(140,110,80,0.7)', 2.4);
  for (let i = 0; i < 3; i++) {
    line(c, 286, 348 + i * 6, 310, 352 + i * 6, 'rgba(110,90,70,0.65)', 2);
  }
  if (v.has('openbook')) {
    circ(c, 338, 352, 7.5, '#31517d');
    circ(c, 342, 349, 6.4, '#f7ead0');
    drawSparkleStar(c, 350, 362, 5, '#31517d');
  } else {
    circ(c, 338, 352, 7, '#f2a93b');
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(c, 338 + Math.cos(a) * 9.5, 352 + Math.sin(a) * 9.5,
        338 + Math.cos(a) * 13, 352 + Math.sin(a) * 13, '#f2a93b', 2.4);
    }
  }
  c.restore();

  // teapot and cup
  ell(c, 288, 362, 15, 11, '#2a6f6a');
  poly(c, [[276, 358], [264, 350], [272, 366]], '#1d4f4b');
  c.beginPath(); c.arc(304, 360, 8, -1.1, 1.1);
  c.strokeStyle = '#1d4f4b'; c.lineWidth = 4; c.stroke();
  circ(c, 288, 351, 4, '#e9c46a');
  c.save(); c.globalAlpha = 0.6;
  circ(c, 268, 342, 4.6, '#ffffff');
  circ(c, 262, 332, 6, '#ffffff');
  c.restore();

  // candles (difference: three / two)
  const candleXs = v.has('candles') ? [384, 406] : [376, 392, 408];
  const candleHs = [30, 42, 26];
  candleXs.forEach((cx, i) => {
    const h = candleHs[i];
    glow(c, cx, 372 - h - 8, 34, 'rgba(255,205,110,1)', 0.75);
    rr(c, cx - 6, 372 - h, 12, h, 3);
    c.fillStyle = '#f4ecd2'; c.fill();
    c.fillStyle = 'rgba(210,190,150,0.8)';
    c.fillRect(cx + 2, 372 - h, 4, h);
    ell(c, cx, 372, 10, 3.6, '#8a6a3a');
    ell(c, cx, 372 - h - 9, 4.6, 8.5, '#ffb84d');
    ell(c, cx, 372 - h - 7, 2.4, 5, '#fff3cf');
  });
  c.restore();

  // ---- globe (difference: continent colour) ----
  c.save();
  softShadow(c, 494, 448, 46, 9, 0.38);
  line(c, 494, 448, 494, 398, '#4a3423', 8);
  ell(c, 494, 448, 34, 8, '#3c2a1c');
  c.beginPath();
  c.arc(494, 356, 42, Math.PI * 0.72, Math.PI * 1.95);
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 5; c.stroke();
  const ocean = c.createRadialGradient(478, 338, 6, 494, 356, 44);
  ocean.addColorStop(0, '#7fb3d5'); ocean.addColorStop(1, '#2f5d8a');
  circ(c, 494, 356, 40, null);
  c.fillStyle = ocean; c.fill();
  c.save();
  c.beginPath(); c.arc(494, 356, 40, 0, Math.PI * 2); c.clip();
  const land = v.has('globe') ? '#e08a3c' : '#5d9c4a';
  const landDark = v.has('globe') ? '#b96a28' : '#43753a';
  ell(c, 474, 338, 17, 12, land, -0.4);
  ell(c, 486, 366, 11, 16, land, 0.3);
  ell(c, 516, 344, 15, 10, land, 0.2);
  ell(c, 522, 372, 9, 7, landDark, -0.3);
  ell(c, 466, 372, 8, 6, landDark, 0.4);
  c.strokeStyle = 'rgba(255,255,255,0.35)';
  c.lineWidth = 1.6;
  for (const ry of [-22, 0, 22]) {
    c.beginPath(); c.ellipse(494, 356 + ry, 40, 11, 0, 0, Math.PI * 2); c.stroke();
  }
  c.beginPath(); c.ellipse(494, 356, 15, 40, 0, 0, Math.PI * 2); c.stroke();
  c.restore();
  c.beginPath(); c.arc(494, 356, 40, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(30,50,80,0.6)'; c.lineWidth = 2.4; c.stroke();
  circ(c, 494, 312, 5, '#e9c46a');
  c.restore();

  // ---- stacks of books on the floor ----
  const floorStack = (x, y, seed) => {
    const rnd = seededRandom(seed);
    let sy = y;
    for (let i = 0; i < 4; i++) {
      const bw = 46 - i * 5 + rnd() * 6;
      rr(c, x - bw / 2 + (rnd() - 0.5) * 6, sy - 11, bw, 11, 2.5);
      c.fillStyle = BOOK_COLS[Math.floor(rnd() * BOOK_COLS.length)]; c.fill();
      c.fillStyle = 'rgba(253,243,221,0.9)';
      c.fillRect(x - bw / 2 + 4, sy - 8, bw - 8, 2.2);
      sy -= 11;
    }
  };
  softShadow(c, 182, 448, 34, 7, 0.35);
  floorStack(182, 448, 4711);
  softShadow(c, 436, 452, 30, 7, 0.35);
  floorStack(436, 452, 815);

  // dust motes in the lamplight
  speckle(c, 2027, 160, 240, 300, 180, 40, '#ffe9c0', 0.5, 1.6);

  // night vignette
  const vig = c.createRadialGradient(300, 220, 180, 300, 236, 430);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,10,24,0.42)');
  c.fillStyle = vig;
  c.fillRect(0, 0, PW, PH);
}
