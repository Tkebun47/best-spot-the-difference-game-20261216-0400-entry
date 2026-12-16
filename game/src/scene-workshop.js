// Round 2 scene: Bengkel Sepeda — a cosy bicycle workshop in late morning.
// paintWorkshop(c, v) draws one panel; v holds the altered difference ids.

import { PW, PH, rr, circ, ell, line, poly, vGrad, glow, softShadow, label, speckle, seededRandom, drawClock, drawCat, drawPlantPot, woodPlanks } from './draw-helpers.js';

function drawWheel(c, x, y, r, tire = '#33302e', rim = '#c9cfd6') {
  circ(c, x, y, r, tire);
  circ(c, x, y, r * 0.86, 'rgba(0,0,0,0)');
  c.beginPath(); c.arc(x, y, r * 0.84, 0, Math.PI * 2);
  c.strokeStyle = rim; c.lineWidth = Math.max(2.5, r * 0.07); c.stroke();
  c.strokeStyle = 'rgba(190,198,206,0.8)';
  c.lineWidth = 1.4;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(a) * r * 0.83, y + Math.sin(a) * r * 0.83);
    c.stroke();
  }
  circ(c, x, y, Math.max(3.5, r * 0.11), '#8d97a1');
  circ(c, x, y, Math.max(1.8, r * 0.05), '#5c666e');
}

function drawToolSilhouettes(c, missingWrench) {
  const steel = '#7d8791';
  const darkSteel = '#59636c';
  const grip = '#b03a2e';
  // hammer
  line(c, 222, 168, 222, 216, '#a9744f', 7);
  rr(c, 206, 152, 34, 17, 4); c.fillStyle = darkSteel; c.fill();
  // wrench (difference: present / missing)
  if (!missingWrench) {
    c.save();
    c.translate(250, 196); c.rotate(0.5);
    rr(c, -5, -6, 10, 44, 5); c.fillStyle = steel; c.fill();
    c.beginPath(); c.arc(0, -14, 12, 0.7, Math.PI * 2 - 0.7);
    c.lineTo(0, -14); c.closePath();
    c.fillStyle = steel; c.fill();
    circ(c, 0, 34, 6, darkSteel);
    c.restore();
  } else {
    circ(c, 250, 178, 3, '#4e3b2c'); // empty peg
  }
  // screwdrivers
  for (const [sx, col] of [[284, grip], [302, '#e9a13b']]) {
    rr(c, sx - 5, 156, 10, 26, 4); c.fillStyle = col; c.fill();
    line(c, sx, 182, sx, 222, steel, 4.4);
    poly(c, [[sx - 3, 222], [sx + 3, 222], [sx, 232]], darkSteel);
  }
  // pliers
  c.save(); c.translate(334, 188); c.rotate(-0.16);
  poly(c, [[-4, -30], [5, -30], [3, -6], [-3, -6]], steel);
  line(c, -3, -6, -13, 30, grip, 7);
  line(c, 3, -6, 13, 30, grip, 7);
  circ(c, 0, -6, 5, darkSteel);
  c.restore();
  // saw
  c.save(); c.translate(372, 196);
  poly(c, [[-26, -26], [24, -16], [24, 2], [-26, 12]], '#b9c2ca');
  c.fillStyle = '#8a5f3d';
  rr(c, 20, -20, 15, 30, 5); c.fill();
  c.strokeStyle = 'rgba(90,100,110,0.7)'; c.lineWidth = 1.6;
  c.beginPath();
  for (let i = 0; i < 9; i++) { const tx = -24 + i * 6; c.moveTo(tx, 11 - i * 0.4); c.lineTo(tx + 3, 16 - i * 0.4); }
  c.stroke();
  c.restore();
  // second row: spanners and hex keys
  for (const sx of [220, 244, 268]) {
    c.save(); c.translate(sx, 252); c.rotate(0.24);
    rr(c, -4, -14, 8, 30, 4); c.fillStyle = steel; c.fill();
    circ(c, 0, -18, 8, steel);
    circ(c, 0, -18, 3.6, '#8a6a4a');
    c.restore();
  }
  // coiled inner tube
  c.beginPath(); c.arc(352, 250, 17, 0, Math.PI * 2);
  c.strokeStyle = '#3a3a3a'; c.lineWidth = 8; c.stroke();
  c.beginPath(); c.arc(352, 250, 17, -0.4, 0.9);
  c.strokeStyle = '#c94f6d'; c.lineWidth = 8; c.stroke();
  // oil can
  poly(c, [[300, 266], [322, 266], [318, 240], [304, 240]], '#2a7f6f');
  line(c, 311, 240, 326, 224, '#c9cfd6', 3.4);
  circ(c, 311, 252, 5, '#e9c46a');
}

export function paintWorkshop(c, v) {
  // ---- wall and floor ----
  vGrad(c, 0, 0, PW, 372, [[0, '#e8d3ae'], [0.7, '#dec39b'], [1, '#cdb088']]);
  speckle(c, 123, 0, 0, PW, 372, 110, '#b89a6e', 0.35, 1.8);
  c.fillStyle = '#8a6a4a';
  c.fillRect(0, 356, PW, 14);
  woodPlanks(c, 0, 370, PW, PH - 370, '#9c744e', 'rgba(80,55,32,0.55)', 5);
  c.save();
  c.beginPath(); c.rect(0, 370, PW, PH - 370); c.clip();
  for (let i = 0; i < 8; i++) line(c, -30 + i * 92, PH, 50 + i * 70, 370, 'rgba(80,55,32,0.4)', 2.4);
  c.restore();
  // rug
  ell(c, 318, 446, 196, 24, '#a44a4a');
  ell(c, 318, 446, 172, 19, '#c96f5a');
  ell(c, 318, 446, 140, 14, '#e0a878');
  ell(c, 318, 446, 96, 9, '#a44a4a');

  // ---- bunting across the top ----
  c.save();
  c.beginPath();
  c.moveTo(-6, 8);
  c.quadraticCurveTo(300, 52, 606, 4);
  c.strokeStyle = 'rgba(90,70,50,0.7)'; c.lineWidth = 2.2; c.stroke();
  const flagCols = ['#c94f6d', '#e9c46a', '#2a9d8f', '#f4a261', '#7fb3d5'];
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * 300 + t * t * 606;
    const y = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 52 + t * t * 4;
    poly(c, [[x - 13, y], [x + 13, y], [x, y + 26]], flagCols[i % 5]);
  }
  c.restore();

  // ---- arched window, left, with rooftops outside ----
  c.save();
  c.beginPath();
  c.moveTo(36, 258); c.lineTo(36, 118);
  c.arc(94, 118, 58, Math.PI, 0);
  c.lineTo(152, 258); c.closePath();
  const wg = c.createLinearGradient(0, 60, 0, 258);
  wg.addColorStop(0, '#a8d4f0'); wg.addColorStop(0.6, '#d9ecf7'); wg.addColorStop(1, '#ffe3ae');
  c.fillStyle = wg; c.fill();
  c.clip();
  glow(c, 66, 108, 62, 'rgba(255,220,140,1)', 0.85);
  circ(c, 66, 108, 17, '#fff0bc');
  poly(c, [[20, 258], [20, 214], [66, 190], [112, 214], [112, 258]], '#b06a52');
  poly(c, [[96, 258], [96, 226], [136, 206], [172, 226], [172, 258]], '#8c5a48');
  poly(c, [[14, 216], [66, 188], [118, 216], [106, 216], [66, 198], [26, 216]], '#7e4636');
  ell(c, 128, 96, 30, 11, 'rgba(255,255,255,0.9)');
  ell(c, 112, 88, 20, 10, 'rgba(255,255,255,0.9)');
  c.restore();
  c.beginPath();
  c.moveTo(36, 258); c.lineTo(36, 118);
  c.arc(94, 118, 58, Math.PI, 0);
  c.lineTo(152, 258); c.closePath();
  c.strokeStyle = '#6b4a30'; c.lineWidth = 7; c.stroke();
  line(c, 94, 62, 94, 258, '#6b4a30', 4.4);
  line(c, 36, 176, 152, 176, '#6b4a30', 4.4);
  // curtains
  for (const sgn of [-1, 1]) {
    const cx = sgn < 0 ? 44 : 144;
    c.beginPath();
    c.moveTo(cx, 84);
    c.quadraticCurveTo(cx - sgn * 4, 170, cx + sgn * 10, 252);
    c.lineTo(cx + sgn * 24, 252);
    c.quadraticCurveTo(cx + sgn * 16, 160, cx + sgn * 22, 96);
    c.closePath();
    c.fillStyle = '#c96f5a'; c.fill();
    c.strokeStyle = 'rgba(140,60,45,0.6)'; c.lineWidth = 2;
    for (let i = 1; i < 4; i++) {
      c.beginPath();
      c.moveTo(cx + sgn * i * 6, 92 + i * 4);
      c.quadraticCurveTo(cx + sgn * (i * 6 - 2), 170, cx + sgn * (10 + i * 4), 248);
      c.stroke();
    }
  }
  // light shaft and dust
  c.save();
  c.globalAlpha = 0.16;
  poly(c, [[60, 150], [152, 190], [330, 420], [150, 430]], '#ffe9b0');
  c.restore();
  speckle(c, 777, 90, 180, 220, 220, 46, '#fff3cf', 0.75, 1.7);

  // ---- clock (difference) above the pegboard ----
  drawClock(c, 300, 82, 27, 10, v.has('clock') ? 35 : 5, '#6b4a30', '#fdf6e3');

  // ---- pegboard with tools ----
  rr(c, 196, 128, 208, 148, 8);
  c.fillStyle = '#a87e56'; c.fill();
  c.strokeStyle = '#7d5a38'; c.lineWidth = 4; c.stroke();
  c.save();
  c.fillStyle = 'rgba(80,55,32,0.55)';
  for (let gx = 212; gx < 396; gx += 16)
    for (let gy = 144; gy < 268; gy += 16) {
      c.beginPath(); c.arc(gx, gy, 1.9, 0, Math.PI * 2); c.fill();
    }
  c.restore();
  drawToolSilhouettes(c, v.has('wrench'));

  // ---- hanging spare wheel, left of pegboard ----
  drawWheel(c, 174, 150, 33);
  line(c, 174, 104, 174, 118, '#6b4a30', 4);

  // ---- poster (difference: bicycle / gear) ----
  c.save();
  softShadow(c, 520, 168, 52, 8, 0.22);
  rr(c, 468, 44, 96, 120, 4);
  c.fillStyle = '#fdf3dd'; c.fill();
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 3.4; c.stroke();
  rr(c, 476, 52, 80, 76, 3);
  c.fillStyle = '#2a6f6a'; c.fill();
  if (v.has('poster')) {
    // big gear
    c.save();
    c.translate(516, 90);
    c.fillStyle = '#e9c46a';
    for (let i = 0; i < 8; i++) {
      c.save(); c.rotate((i / 8) * Math.PI * 2);
      rr(c, -6, -34, 12, 16, 3); c.fill();
      c.restore();
    }
    circ(c, 0, 0, 25, '#e9c46a');
    circ(c, 0, 0, 11, '#2a6f6a');
    c.restore();
  } else {
    // little bicycle pictogram
    c.strokeStyle = '#f7ead0'; c.lineWidth = 3.4; c.lineCap = 'round';
    for (const wx of [494, 538]) {
      c.beginPath(); c.arc(wx, 108, 13, 0, Math.PI * 2); c.stroke();
    }
    c.beginPath();
    c.moveTo(494, 108); c.lineTo(510, 84); c.lineTo(534, 84); c.lineTo(538, 108);
    c.moveTo(510, 84); c.lineTo(518, 108); c.lineTo(494, 108);
    c.moveTo(534, 84); c.lineTo(518, 108);
    c.stroke();
    line(c, 502, 80, 516, 80, '#f7ead0', 4);
    line(c, 534, 84, 540, 76, '#f7ead0', 3.4);
  }
  label(c, 'BENGKEL', 516, 140, 14, '#5a3d2b', 'center', 'bold', 'Arial, sans-serif');
  label(c, 'SEPEDA', 516, 155, 11, '#8a6a4a', 'center', 'bold', 'Arial, sans-serif');
  c.restore();

  // ---- hanging bulb (difference: lit / dark) ----
  const bulbOn = !v.has('bulb');
  line(c, 438, 0, 438, 104, '#4a4038', 3.4);
  poly(c, [[416, 132], [460, 132], [446, 104], [430, 104]], '#2a6f6a');
  ell(c, 438, 132, 22, 5, '#1d4f4b');
  if (bulbOn) glow(c, 438, 148, 74, 'rgba(255,214,120,1)', 0.85);
  circ(c, 438, 148, 13, bulbOn ? '#ffe9a8' : '#aeb8bf');
  c.strokeStyle = 'rgba(90,70,50,0.6)'; c.lineWidth = 2;
  c.beginPath(); c.arc(438, 148, 13, 0, Math.PI * 2); c.stroke();
  if (bulbOn) circ(c, 433, 143, 4, '#fff8e0');

  // ---- shelves, right ----
  const shelf = (y) => {
    c.fillStyle = '#8a5f3d';
    c.fillRect(436, y, 146, 9);
    c.fillStyle = 'rgba(255,235,200,0.25)';
    c.fillRect(436, y, 146, 3);
    poly(c, [[446, y + 9], [458, y + 9], [446, y + 24]], '#6b4a30');
    poly(c, [[560, y + 9], [572, y + 9], [572, y + 24]], '#6b4a30');
  };
  // top shelf: jars and boxes
  const jar = (x, y, w, h, col, lid) => {
    rr(c, x, y - h, w, h, 4);
    c.fillStyle = col; c.fill();
    rr(c, x - 1, y - h - 7, w + 2, 8, 3);
    c.fillStyle = lid; c.fill();
    c.save(); c.globalAlpha = 0.5;
    c.fillStyle = '#ffffff'; c.fillRect(x + 3, y - h + 4, 4, h - 10);
    c.restore();
  };
  jar(448, 216, 24, 36, 'rgba(168,216,234,0.9)', '#b03a2e');
  jar(480, 216, 20, 28, 'rgba(246,215,160,0.95)', '#2a6f6a');
  rr(c, 508, 184, 34, 32, 3); c.fillStyle = '#c96f5a'; c.fill();
  line(c, 508, 196, 542, 196, 'rgba(120,55,40,0.6)', 2.4);
  label(c, 'BAN', 525, 207, 10, '#fdf3dd', 'center', 'bold', 'Arial, sans-serif');
  jar(550, 216, 22, 40, 'rgba(190,225,190,0.9)', '#e9a13b');
  shelf(216);
  // middle shelf: books and a helmet
  const bookCols = ['#b03a2e', '#2a6f6a', '#e9a13b', '#31517d', '#7d4a7e', '#4c7d3e'];
  let bx = 444;
  const rndBooks = seededRandom(314);
  for (let i = 0; i < 7; i++) {
    const bw = 11 + rndBooks() * 6;
    const bh = 34 + rndBooks() * 10;
    rr(c, bx, 276 - bh, bw, bh, 2);
    c.fillStyle = bookCols[i % 6]; c.fill();
    line(c, bx + 2, 276 - bh + 7, bx + bw - 2, 276 - bh + 7, 'rgba(255,240,210,0.75)', 2);
    bx += bw + 2.5;
  }
  c.beginPath(); // helmet
  c.arc(548, 276, 24, Math.PI, 0);
  c.closePath();
  c.fillStyle = '#e9c46a'; c.fill();
  c.strokeStyle = '#b98a2e'; c.lineWidth = 2.6; c.stroke();
  for (const dx of [-14, 0, 14]) line(c, 548 + dx, 254, 548 + dx * 1.25, 274, 'rgba(150,105,35,0.7)', 3);
  shelf(276);
  // bottom shelf: crates and spray cans
  rr(c, 444, 302, 52, 34, 3); c.fillStyle = '#a87e56'; c.fill();
  for (let i = 0; i < 3; i++) line(c, 446, 311 + i * 9, 494, 311 + i * 9, 'rgba(80,55,32,0.55)', 2.4);
  for (const [cx, col] of [[514, '#c94f6d'], [534, '#2a9d8f'], [554, '#e9a13b']]) {
    rr(c, cx, 304, 15, 32, 4); c.fillStyle = col; c.fill();
    rr(c, cx + 2, 297, 11, 8, 2); c.fillStyle = '#e8e2d4'; c.fill();
    ell(c, cx + 7.5, 320, 5, 8, 'rgba(255,255,255,0.55)');
  }
  shelf(336);

  // ---- workbench under the window, plant (difference: flower colour) ----
  softShadow(c, 96, 366, 86, 10, 0.28);
  rr(c, 18, 308, 158, 14, 4);
  c.fillStyle = '#8a5f3d'; c.fill();
  c.fillStyle = '#6b4a30';
  c.fillRect(28, 322, 12, 42);
  c.fillRect(152, 322, 12, 42);
  c.fillRect(28, 344, 136, 8);
  // vice and small parts on the bench
  rr(c, 34, 288, 26, 20, 3); c.fillStyle = '#59636c'; c.fill();
  line(c, 47, 288, 47, 276, '#7d8791', 5);
  circ(c, 47, 274, 5, '#b03a2e');
  for (const [px, py] of [[84, 302], [96, 306], [90, 296]]) circ(c, px, py, 4, '#c9cfd6');
  drawPlantPot(c, 132, 292, 0.78, '#b06a52', '#4c7d3e', v.has('flower') ? '#f2c94c' : '#e88ca0');

  // ---- stack of tyres (difference: three / two) ----
  const tyreCount = v.has('tires') ? 2 : 3;
  softShadow(c, 66, 444, 52, 9, 0.3);
  for (let i = 0; i < tyreCount; i++) {
    const ty = 424 - i * 27;
    ell(c, 66, ty, 46, 17, '#33302e');
    ell(c, 66, ty - 3, 46, 16, '#45413d');
    ell(c, 66, ty - 4, 24, 9, '#241f1c');
    ell(c, 66, ty - 5, 24, 8, '#17130f');
    c.save(); c.globalAlpha = 0.35;
    ell(c, 44, ty - 12, 18, 5, '#8d97a1');
    c.restore();
  }
  label(c, '28', 66, 424 - (tyreCount - 1) * 27 - 4, 13, '#e8e2d4', 'center', 'bold', 'Arial, sans-serif');

  // ---- toolbox (difference: open / closed) ----
  softShadow(c, 152, 450, 46, 8, 0.3);
  if (v.has('toolbox')) {
    c.save();
    c.translate(118, 414); c.rotate(-1.15);
    rr(c, 0, -26, 68, 26, 6); c.fillStyle = '#8c2f26'; c.fill();
    c.restore();
    rr(c, 118, 414, 68, 34, 6); c.fillStyle = '#b03a2e'; c.fill();
    rr(c, 124, 406, 56, 14, 4); c.fillStyle = '#5d3f27'; c.fill();
    line(c, 138, 410, 138, 392, '#7d8791', 5);
    circ(c, 138, 390, 6, '#7d8791');
    line(c, 158, 410, 166, 394, '#a9744f', 6);
    rr(c, 160, 382, 14, 12, 3); c.fillStyle = '#59636c'; c.fill();
  } else {
    rr(c, 118, 412, 68, 36, 6); c.fillStyle = '#b03a2e'; c.fill();
    rr(c, 118, 412, 68, 13, 6); c.fillStyle = '#8c2f26'; c.fill();
    c.beginPath(); c.arc(152, 412, 17, Math.PI, 0);
    c.strokeStyle = '#5d3f27'; c.lineWidth = 5; c.stroke();
    rr(c, 144, 424, 16, 12, 3); c.fillStyle = '#e9c46a'; c.fill();
    circ(c, 152, 430, 3.2, '#8c6a1e');
  }
  line(c, 122, 448, 182, 448, 'rgba(90,30,25,0.6)', 3);

  // ---- the bicycle, centre stage on a repair stand ----
  c.save();
  softShadow(c, 322, 452, 168, 12, 0.32);
  line(c, 322, 448, 322, 396, '#59636c', 7);       // stand post
  line(c, 292, 452, 352, 452, '#59636c', 7);
  line(c, 322, 410, 296, 452, '#59636c', 5);
  line(c, 322, 410, 348, 452, '#59636c', 5);
  const rear = [238, 384];
  const front = [410, 384];
  const seatTop = [284, 298];
  const headTube = [392, 306];
  const crank = [322, 392];
  drawWheel(c, rear[0], rear[1], 60);
  drawWheel(c, front[0], front[1], 60);
  // mudguards
  c.beginPath(); c.arc(rear[0], rear[1], 66, Math.PI * 1.08, Math.PI * 1.78);
  c.strokeStyle = '#17584a'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(front[0], front[1], 66, Math.PI * 1.18, Math.PI * 1.92);
  c.strokeStyle = '#17584a'; c.lineWidth = 6; c.stroke();
  // frame
  const frame = '#1f7a68';
  const tube = (a, b, w = 8) => line(c, a[0], a[1], b[0], b[1], frame, w);
  tube(seatTop, headTube);                 // top tube
  tube(headTube, crank);                   // down tube
  tube(seatTop, crank);                    // seat tube
  tube(seatTop, rear, 6);                  // seat stay
  tube(crank, rear, 6);                    // chain stay
  tube(headTube, front, 7);                // fork
  line(c, seatTop[0], seatTop[1], headTube[0], headTube[1], 'rgba(255,255,255,0.28)', 2.6);
  // chain and crank
  line(c, rear[0], rear[1] - 9, crank[0], crank[1] - 15, 'rgba(60,60,60,0.85)', 3.4);
  line(c, rear[0], rear[1] + 9, crank[0], crank[1] + 15, 'rgba(60,60,60,0.85)', 3.4);
  circ(c, crank[0], crank[1], 16, 'none');
  c.beginPath(); c.arc(crank[0], crank[1], 16, 0, Math.PI * 2);
  c.strokeStyle = '#59636c'; c.lineWidth = 4; c.stroke();
  line(c, crank[0], crank[1], crank[0] + 20, crank[1] + 22, '#59636c', 5);
  line(c, crank[0], crank[1], crank[0] - 20, crank[1] - 22, '#59636c', 5);
  rr(c, crank[0] + 12, crank[1] + 20, 22, 7, 3); c.fillStyle = '#33302e'; c.fill();
  rr(c, crank[0] - 34, crank[1] - 27, 22, 7, 3); c.fill();
  // saddle
  line(c, seatTop[0], seatTop[1], seatTop[0] - 4, seatTop[1] - 14, '#8d97a1', 6);
  c.beginPath();
  c.moveTo(252, 284);
  c.quadraticCurveTo(284, 272, 306, 282);
  c.quadraticCurveTo(292, 292, 264, 292);
  c.closePath();
  c.fillStyle = '#7d4a2d'; c.fill();
  // handlebar, grips, bell (difference: bell present / absent)
  line(c, headTube[0], headTube[1], 398, 282, '#8d97a1', 6);
  c.beginPath();
  c.moveTo(374, 276);
  c.quadraticCurveTo(398, 266, 420, 278);
  c.strokeStyle = '#59636c'; c.lineWidth = 5.4; c.lineCap = 'round'; c.stroke();
  line(c, 374, 276, 366, 284, '#7d4a2d', 8);
  line(c, 420, 278, 428, 286, '#7d4a2d', 8);
  if (!v.has('bell')) {
    ell(c, 406, 272, 10, 7, '#e9c46a');
    circ(c, 406, 265, 3.4, '#b98a2e');
    circ(c, 402, 269, 2.6, '#fff3cf');
  }
  // basket with baguette and flowers
  c.save();
  softShadow(c, 452, 372, 34, 7, 0.22);
  poly(c, [[424, 322], [482, 322], [472, 366], [434, 366]], '#b98a56');
  c.save();
  c.beginPath();
  c.moveTo(424, 322); c.lineTo(482, 322); c.lineTo(472, 366); c.lineTo(434, 366);
  c.closePath(); c.clip();
  for (let i = 0; i < 6; i++) line(c, 430 + i * 10, 320, 436 + i * 8, 368, 'rgba(110,76,40,0.65)', 3);
  for (let i = 0; i < 4; i++) line(c, 422, 332 + i * 10, 484, 332 + i * 10, 'rgba(110,76,40,0.65)', 3);
  c.restore();
  rr(c, 420, 316, 66, 10, 4); c.fillStyle = '#8a5f3d'; c.fill();
  c.save();
  c.translate(446, 312); c.rotate(-0.5);
  ell(c, 0, 0, 26, 8, '#e0aa6e');
  for (const dx of [-14, -4, 6, 16]) line(c, dx, -6, dx + 5, 5, '#b97f42', 2.6);
  c.restore();
  for (const [fx, fy, col] of [[466, 306, '#e88ca0'], [478, 314, '#f2c94c'], [456, 300, '#c94f6d']]) {
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circ(c, fx + Math.cos(a) * 4.6, fy + Math.sin(a) * 4.6, 4, col);
    }
    circ(c, fx, fy, 2.8, '#fff3cf');
  }
  c.restore();
  c.restore();

  // ---- floor pump leaning by the shelves ----
  c.save();
  c.translate(428, 448); c.rotate(0.18);
  rr(c, -6, -86, 12, 86, 5); c.fillStyle = '#2a6f6a'; c.fill();
  line(c, -20, -92, 20, -92, '#7d4a2d', 7);
  line(c, 0, -86, 0, -92, '#8d97a1', 4);
  ell(c, 0, 2, 20, 6, '#59636c');
  c.beginPath();
  c.moveTo(6, -60);
  c.quadraticCurveTo(34, -40, 26, -6);
  c.strokeStyle = '#33302e'; c.lineWidth = 4; c.stroke();
  c.restore();

  // ---- cat on a cushion (difference: awake / asleep) ----
  softShadow(c, 522, 448, 56, 9, 0.3);
  ell(c, 522, 434, 54, 17, '#7d4a7e');
  ell(c, 522, 429, 54, 16, '#96619a');
  ell(c, 522, 428, 38, 11, '#a97bab');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI;
    circ(c, 522 + Math.cos(a) * 50, 434 - Math.sin(a) * 8, 2.6, '#e9c46a');
  }
  drawCat(c, 516, 398, 0.95, '#8d97a1', !v.has('cat'), -1);

  // warm wash
  const wash = c.createLinearGradient(0, 0, PW, PH);
  wash.addColorStop(0, 'rgba(255,214,150,0.10)');
  wash.addColorStop(1, 'rgba(90,60,40,0.10)');
  c.fillStyle = wash;
  c.fillRect(0, 0, PW, PH);
}
