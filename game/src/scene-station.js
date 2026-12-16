// Round 1 scene: Stasiun Pagi — a small Indonesian station at dawn.
// paintStation(c, v) draws one panel; v is a Set of difference ids that are
// altered in this panel (empty for panel A, all ids for panel B).

import { PW, PH, rr, circ, ell, line, poly, vGrad, glow, softShadow, label, speckle, seededRandom, drawClock, drawCat, drawBird, drawCloud, drawPlantPot } from './draw-helpers.js';

export function paintStation(c, v) {
  // ---- dawn sky, sun, clouds, birds ----
  vGrad(c, 0, 0, PW, 320, [[0, '#6f9fd0'], [0.42, '#c9d9e8'], [0.72, '#f6d9a4'], [1, '#ffb37a']]);
  glow(c, 82, 208, 150, 'rgba(255,196,96,1)', 0.8);
  circ(c, 82, 208, 29, '#ffe3a1');
  circ(c, 82, 208, 21, '#fff3c9');
  drawCloud(c, 128, 58, 1.0, '#ffffff', 0.92);
  drawCloud(c, 332, 40, 0.8, '#fdf3e6', 0.9);
  drawCloud(c, 512, 76, 0.9, '#ffffff', 0.88);
  drawCloud(c, 228, 104, 0.62, '#fdeedd', 0.8);
  const birds = v.has('birds')
    ? [[386, 66, 0.9], [424, 84, 0.75], [452, 58, 0.65]]
    : [[372, 60, 0.95], [404, 80, 0.8], [434, 56, 0.7], [458, 86, 0.85], [396, 102, 0.6]];
  for (const [bx, by, bs] of birds) drawBird(c, bx, by, bs, 'rgba(44,54,84,0.85)');

  // ---- mountains and mist ----
  poly(c, [[-10, 268], [70, 176], [140, 232], [205, 158], [290, 244], [360, 186], [450, 258], [530, 196], [610, 262], [610, 320], [-10, 320]], '#7d8fb8');
  poly(c, [[-10, 292], [90, 224], [180, 276], [270, 214], [380, 282], [470, 232], [610, 292], [610, 330], [-10, 330]], '#5d7d8c');
  c.save();
  c.globalAlpha = 0.35;
  c.fillStyle = '#ffffff';
  c.fillRect(0, 252, PW, 16);
  c.globalAlpha = 0.22;
  c.fillRect(0, 272, PW, 12);
  c.restore();

  // ---- rice terraces either side of the building ----
  const terrace = (x0, x1, flip) => {
    const greens = ['#7fae4c', '#93bd57', '#6f9c40', '#a5c96a', '#84b353'];
    for (let i = 0; i < 5; i++) {
      const y = 286 + i * 13;
      const inset = flip ? i * 14 : -i * 14;
      c.fillStyle = greens[i];
      c.beginPath();
      c.moveTo(x0, y);
      c.quadraticCurveTo((x0 + x1) / 2, y + 9, x1, y);
      c.lineTo(x1, y + 14);
      c.quadraticCurveTo((x0 + x1) / 2, y + 23, x0, y + 14);
      c.closePath();
      c.fill();
      c.save();
      c.globalAlpha = 0.5;
      line(c, x0 + 8 + inset * 0.2, y + 5, x1 - 10, y + 5, '#dff0f2', 2);
      c.restore();
    }
  };
  terrace(-6, 176, false);
  terrace(452, 606, true);

  // ---- banyan tree, right ----
  c.save();
  poly(c, [[548, 348], [556, 238], [566, 238], [578, 348]], '#5d4632');
  poly(c, [[556, 262], [516, 214], [526, 206], [560, 244]], '#5d4632');
  poly(c, [[564, 258], [600, 216], [606, 226], [570, 246]], '#5d4632');
  const rndTree = seededRandom(4242);
  const leafCols = ['#3e6b34', '#4c7d3e', '#5d8f47', '#6fa055'];
  for (let i = 0; i < 46; i++) {
    const a = rndTree() * Math.PI * 2;
    const rad = Math.sqrt(rndTree());
    const lx = 548 + Math.cos(a) * rad * 74;
    const ly = 168 + Math.sin(a) * rad * 62;
    circ(c, lx, ly, 15 + rndTree() * 19, leafCols[i % 4]);
  }
  for (let i = 0; i < 14; i++) { // hanging roots
    const rx = 492 + rndTree() * 104;
    line(c, rx, 196 + rndTree() * 30, rx + (rndTree() - 0.5) * 8, 268 + rndTree() * 42, 'rgba(93,70,50,0.75)', 2.2);
  }
  speckle(c, 515, 478, 104, 128, 128, 60, '#a8c97e', 0.5, 2.4);
  c.restore();

  // ---- station building ----
  softShadow(c, 310, 344, 168, 14, 0.3);
  c.fillStyle = '#f3e3c2';
  c.fillRect(172, 198, 280, 142);
  c.fillStyle = 'rgba(190,140,90,0.35)';
  c.fillRect(172, 326, 280, 14);
  speckle(c, 31, 172, 198, 280, 142, 70, '#d9bd8f', 0.5, 1.8);
  // roof
  poly(c, [[152, 204], [196, 148], [428, 148], [472, 204]], '#a34a38');
  poly(c, [[152, 204], [196, 148], [428, 148], [472, 204], [452, 204], [418, 162], [206, 162], [172, 204]], '#b8573f');
  c.save();
  c.beginPath();
  c.moveTo(152, 204); c.lineTo(196, 148); c.lineTo(428, 148); c.lineTo(472, 204);
  c.closePath(); c.clip();
  for (let i = 0; i < 7; i++) line(c, 150, 162 + i * 7, 474, 162 + i * 7, 'rgba(90,32,22,0.45)', 2.4);
  for (let i = 0; i < 26; i++) line(c, 168 + i * 12, 146, 160 + i * 12, 206, 'rgba(90,32,22,0.3)', 2);
  c.restore();
  line(c, 196, 148, 428, 148, '#7e3728', 6);
  circ(c, 312, 140, 7, '#7e3728');
  // sign board
  rr(c, 222, 206, 180, 36, 6);
  c.fillStyle = '#14524e'; c.fill();
  c.strokeStyle = '#e9c46a'; c.lineWidth = 2.5; c.stroke();
  label(c, 'STASIUN KECIL', 312, 225, 21, '#f7ead0');
  // clock (difference)
  drawClock(c, 196, 224, 21, 6, v.has('clock') ? 40 : 10);
  // hanging flower basket right of the sign
  line(c, 434, 204, 434, 216, '#5a3d2b', 2.5);
  drawPlantPot(c, 434, 238, 0.62, '#9c5a3c', '#4c7d3e', '#e88ca0');
  // arched windows with warm light
  const windowUnit = (x) => {
    c.beginPath();
    c.moveTo(x, 316); c.lineTo(x, 272);
    c.arc(x + 21, 272, 21, Math.PI, 0);
    c.lineTo(x + 42, 316); c.closePath();
    const g = c.createLinearGradient(x, 250, x, 316);
    g.addColorStop(0, '#ffd98c'); g.addColorStop(1, '#f2a95c');
    c.fillStyle = g; c.fill();
    c.strokeStyle = '#6b4a30'; c.lineWidth = 4; c.stroke();
    line(c, x + 21, 252, x + 21, 316, '#6b4a30', 3);
    line(c, x, 286, x + 42, 286, '#6b4a30', 3);
    c.save(); c.globalAlpha = 0.55;
    poly(c, [[x + 5, 312], [x + 20, 258], [x + 28, 258], [x + 14, 312]], '#fff6dd');
    c.restore();
  };
  windowUnit(196);
  windowUnit(386);
  // door
  rr(c, 288, 252, 48, 88, 5);
  c.fillStyle = '#14524e'; c.fill();
  c.strokeStyle = '#0d3a37'; c.lineWidth = 3; c.stroke();
  rr(c, 296, 262, 32, 34, 4);
  c.fillStyle = '#ffd98c'; c.fill();
  line(c, 312, 262, 312, 296, '#0d3a37', 2.5);
  circ(c, 328, 302, 3.4, '#e9c46a');
  // timetable board and poster
  rr(c, 248, 258, 34, 48, 3);
  c.fillStyle = '#fdf6e3'; c.fill();
  c.strokeStyle = '#6b4a30'; c.lineWidth = 2.5; c.stroke();
  label(c, 'JADWAL', 265, 267, 8.5, '#14524e', 'center', 'bold', 'Arial, sans-serif');
  for (let i = 0; i < 4; i++) line(c, 254, 278 + i * 7, 276, 278 + i * 7, 'rgba(90,70,50,0.6)', 2);
  rr(c, 344, 258, 34, 48, 3);
  c.fillStyle = '#e9c46a'; c.fill();
  c.strokeStyle = '#6b4a30'; c.stroke();
  circ(c, 361, 276, 10, '#f4a261');
  poly(c, [[348, 302], [358, 288], [366, 296], [372, 302]], '#2a6f6a');
  label(c, 'PAGI', 361, 311, 8.5, '#5a3d2b', 'center', 'bold', 'Arial, sans-serif');

  // ---- platform ----
  vGrad(c, 0, 340, PW, 132, [[0, '#cbb59a'], [0.5, '#b39a7d'], [1, '#8f7960']]);
  c.save();
  c.beginPath(); c.rect(0, 340, PW, 132); c.clip();
  for (let i = 0; i < 9; i++) line(c, -40 + i * 82, 472, 60 + i * 62, 340, 'rgba(90,70,50,0.4)', 2.4);
  for (let i = 0; i < 5; i++) line(c, 0, 352 + i * 26, PW, 352 + i * 26, 'rgba(90,70,50,0.35)', 2.2);
  speckle(c, 87, 0, 340, PW, 132, 130, '#6f5942', 0.35, 1.8);
  c.restore();
  c.fillStyle = '#e9c46a';
  c.fillRect(0, 402, PW, 7);
  c.fillStyle = 'rgba(60,45,30,0.55)';
  for (let x = 6; x < PW; x += 34) c.fillRect(x, 402, 15, 7);
  // tracks in the foreground
  c.fillStyle = '#6d5b4a';
  c.fillRect(0, 430, PW, 42);
  for (let x = 4; x < PW; x += 42) {
    c.fillStyle = '#4e3b2c';
    c.fillRect(x, 434, 26, 34);
    c.fillStyle = 'rgba(255,230,190,0.14)';
    c.fillRect(x, 434, 26, 5);
  }
  line(c, 0, 442, PW, 442, '#cfd6dd', 5);
  line(c, 0, 442, PW, 442, '#7d8791', 2);
  line(c, 0, 464, PW, 464, '#cfd6dd', 5);
  line(c, 0, 464, PW, 464, '#7d8791', 2);
  speckle(c, 55, 0, 430, PW, 42, 90, '#3e3226', 0.5, 2);

  // ---- small locomotive, left ----
  c.save();
  softShadow(c, 102, 438, 104, 12, 0.35);
  // steam puffs
  for (const [sx, sy, sr, sa] of [[60, 278, 10, 0.65], [52, 256, 13, 0.5], [40, 232, 16, 0.38], [34, 206, 19, 0.26]]) {
    c.save(); c.globalAlpha = sa; circ(c, sx, sy, sr, '#ffffff'); c.restore();
  }
  // cab
  rr(c, 128, 300, 62, 96, 6);
  c.fillStyle = '#1f6f5f'; c.fill();
  poly(c, [[122, 304], [196, 304], [186, 284], [132, 284]], '#8c3b2e');
  rr(c, 140, 314, 38, 38, 5);
  c.fillStyle = '#ffe0a3'; c.fill();
  c.strokeStyle = '#14463c'; c.lineWidth = 3.5; c.stroke();
  circ(c, 159, 330, 9, '#8a5a44');            // driver head
  poly(c, [[148, 352], [170, 352], [166, 338], [152, 338]], '#31517d');
  ell(c, 159, 321, 12, 5, '#274b73');         // cap
  // boiler
  rr(c, 30, 330, 108, 52, 24);
  const bg = c.createLinearGradient(0, 330, 0, 382);
  bg.addColorStop(0, '#2e8a74'); bg.addColorStop(0.5, '#1f6f5f'); bg.addColorStop(1, '#14463c');
  c.fillStyle = bg; c.fill();
  circ(c, 36, 356, 25, '#17584a');
  circ(c, 36, 356, 17, '#0f4237');
  circ(c, 36, 356, 5, '#e9c46a');
  for (const bx of [66, 92, 118]) line(c, bx, 332, bx, 380, 'rgba(233,196,106,0.8)', 3.4);
  // chimney and dome
  poly(c, [[46, 334], [52, 300], [70, 300], [74, 334]], '#33302e');
  ell(c, 61, 300, 13, 6, '#4a4542');
  ell(c, 104, 330, 15, 12, '#e9c46a');
  circ(c, 126, 322, 7, '#c98f2e');
  // headlamp
  glow(c, 18, 336, 40, 'rgba(255,214,120,1)', 0.8);
  rr(c, 12, 326, 16, 20, 4);
  c.fillStyle = '#33302e'; c.fill();
  circ(c, 17, 336, 6, '#ffe9a8');
  // chassis, wheels, rods
  c.fillStyle = '#7e3728';
  c.fillRect(18, 384, 178, 14);
  const wheel = (x, y, r) => {
    circ(c, x, y, r, '#33302e');
    circ(c, x, y, r * 0.78, '#8c3b2e');
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      line(c, x, y, x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, '#5f281e', 3.4);
    }
    circ(c, x, y, r * 0.24, '#e9c46a');
  };
  wheel(52, 416, 21);
  wheel(108, 410, 27);
  wheel(164, 416, 21);
  line(c, 52, 416, 164, 416, 'rgba(220,225,230,0.85)', 4);
  // number plate
  circ(c, 92, 356, 13, '#fdf6e3');
  c.strokeStyle = '#8c3b2e'; c.lineWidth = 2.5; c.stroke();
  label(c, '7', 92, 357, 16, '#8c3b2e');
  c.restore();

  // ---- signal light (difference) ----
  line(c, 212, 430, 212, 372, '#3c4048', 6);
  rr(c, 200, 338, 24, 40, 7);
  c.fillStyle = '#2c2f36'; c.fill();
  const sigRed = v.has('signal');
  circ(c, 212, 350, 7, sigRed ? '#ff5a4e' : '#5a2e2a');
  circ(c, 212, 366, 7, sigRed ? '#274d33' : '#53d769');
  if (sigRed) glow(c, 212, 350, 26, 'rgba(255,90,78,1)', 0.65);
  else glow(c, 212, 366, 26, 'rgba(83,215,105,1)', 0.6);
  c.fillStyle = '#e9c46a';
  c.fillRect(204, 396, 16, 6);

  // ---- coffee cart (difference: canopy colour) ----
  c.save();
  softShadow(c, 282, 430, 66, 10, 0.3);
  const canopyA = v.has('cart') ? '#b03a2e' : '#17817b';
  const canopyB = v.has('cart') ? '#f2d8c9' : '#f7ead0';
  // poles
  line(c, 238, 402, 238, 316, '#6b4a30', 5);
  line(c, 326, 402, 326, 316, '#6b4a30', 5);
  // canopy with scalloped edge
  c.beginPath();
  c.moveTo(226, 322);
  c.quadraticCurveTo(282, 282, 338, 322);
  for (let i = 0; i < 6; i++) {
    const x0 = 338 - i * (112 / 6);
    c.quadraticCurveTo(x0 - 9.3, 334, x0 - 112 / 6, 322);
  }
  c.closePath();
  c.fillStyle = canopyB; c.fill();
  c.save(); c.clip();
  for (let i = 0; i < 6; i += 2) { c.fillStyle = canopyA; c.fillRect(226 + i * (112 / 6), 280, 112 / 6, 58); }
  c.restore();
  c.strokeStyle = 'rgba(90,50,35,0.5)'; c.lineWidth = 2; c.stroke();
  circ(c, 282, 296, 5, '#e9c46a');
  // body
  rr(c, 234, 356, 96, 52, 6);
  const cg = c.createLinearGradient(0, 356, 0, 408);
  cg.addColorStop(0, '#a9744f'); cg.addColorStop(1, '#7d5233');
  c.fillStyle = cg; c.fill();
  for (let i = 0; i < 4; i++) line(c, 238, 368 + i * 11, 326, 368 + i * 11, 'rgba(70,45,25,0.45)', 2);
  rr(c, 230, 348, 104, 12, 4);
  c.fillStyle = '#5d3f27'; c.fill();
  label(c, 'KOPI PAGI', 282, 386, 15, '#f7ead0', 'center', 'bold', 'Arial, sans-serif');
  // kettle with steam, cups, jar
  ell(c, 258, 338, 14, 11, '#9aa5ad');
  poly(c, [[246, 336], [236, 330], [244, 344]], '#7d8791');
  line(c, 248, 330, 268, 330, '#5c666e', 3.4);
  c.save(); c.globalAlpha = 0.65;
  for (const [sx, sy] of [[254, 318], [262, 306]]) circ(c, sx, sy, 6, '#ffffff');
  c.restore();
  for (const cx of [288, 304]) {
    rr(c, cx, 338, 12, 10, 2);
    c.fillStyle = '#fdf6e3'; c.fill();
    ell(c, cx + 6, 339, 6, 2.4, '#6f4a2f');
  }
  rr(c, 316, 330, 13, 18, 3);
  c.fillStyle = 'rgba(190,225,230,0.85)'; c.fill();
  circ(c, 320, 342, 3, '#e88ca0'); circ(c, 326, 336, 3, '#e9c46a');
  // wheels and handle
  circ(c, 252, 418, 13, '#33302e'); circ(c, 252, 418, 5, '#c9cfd6');
  circ(c, 314, 418, 13, '#33302e'); circ(c, 314, 418, 5, '#c9cfd6');
  line(c, 330, 372, 348, 362, '#6b4a30', 4.4);
  c.restore();

  // ---- suitcase and umbrella (difference: open / closed) ----
  softShadow(c, 368, 430, 34, 8, 0.3);
  rr(c, 342, 388, 54, 40, 7);
  const sg = c.createLinearGradient(0, 388, 0, 428);
  sg.addColorStop(0, '#a9744f'); sg.addColorStop(1, '#7d5233');
  c.fillStyle = sg; c.fill();
  c.strokeStyle = '#5d3f27'; c.lineWidth = 2.5; c.stroke();
  line(c, 342, 408, 396, 408, '#5d3f27', 3);
  line(c, 356, 388, 356, 428, 'rgba(93,63,39,0.7)', 4);
  line(c, 382, 388, 382, 428, 'rgba(93,63,39,0.7)', 4);
  rr(c, 360, 380, 18, 10, 4);
  c.strokeStyle = '#5d3f27'; c.lineWidth = 3.4; c.stroke();
  circ(c, 350, 398, 5, '#e9c46a');
  rr(c, 384, 416, 10, 7, 2); c.fillStyle = '#7fb3d5'; c.fill();
  if (v.has('umbrella')) {
    // closed, leaning on the bench
    c.save();
    c.translate(404, 352);
    c.rotate(0.32);
    poly(c, [[0, -34], [9, 30], [0, 40], [-9, 30]], '#c94f6d');
    poly(c, [[0, -34], [9, 30], [0, 40]], '#a83a55');
    line(c, 0, -34, 0, -46, '#5a3d2b', 3.4);
    c.beginPath(); c.arc(5, 44, 6, Math.PI, Math.PI * 2.4);
    c.strokeStyle = '#5a3d2b'; c.lineWidth = 3.4; c.stroke();
    c.restore();
  } else {
    // open above the suitcase
    line(c, 404, 318, 398, 396, '#5a3d2b', 3.6);
    c.beginPath();
    c.moveTo(356, 330);
    c.quadraticCurveTo(404, 282, 452, 330);
    for (let i = 0; i < 5; i++) {
      const x0 = 452 - i * (96 / 5);
      c.quadraticCurveTo(x0 - 9.6, 340, x0 - 96 / 5, 330);
    }
    c.closePath();
    c.fillStyle = '#f2d8c9'; c.fill();
    c.save(); c.clip();
    for (let i = 0; i < 5; i += 2) { c.fillStyle = '#c94f6d'; c.fillRect(356 + i * (96 / 5), 282, 96 / 5, 60); }
    c.restore();
    c.strokeStyle = 'rgba(120,50,70,0.55)'; c.lineWidth = 2; c.stroke();
    line(c, 404, 296, 404, 282, '#5a3d2b', 3.4);
    circ(c, 404, 280, 3.6, '#e9c46a');
  }

  // ---- bench with cat (difference: awake / asleep) ----
  c.save();
  softShadow(c, 484, 432, 82, 10, 0.3);
  for (const lx of [420, 540]) {
    c.fillStyle = '#3c4048';
    c.fillRect(lx, 398, 9, 32);
  }
  for (let i = 0; i < 3; i++) { // back slats
    rr(c, 410, 348 + i * 15, 148, 10, 4);
    c.fillStyle = i % 2 ? '#8a5f3d' : '#9c6f47'; c.fill();
  }
  for (const lx of [416, 544]) { c.fillStyle = '#3c4048'; c.fillRect(lx, 344, 8, 58); }
  rr(c, 406, 396, 156, 12, 5);   // seat
  c.fillStyle = '#a9744f'; c.fill();
  line(c, 410, 402, 558, 402, 'rgba(70,45,25,0.5)', 2.4);
  // folded newspaper on the bench
  c.save();
  c.translate(530, 390); c.rotate(-0.1);
  rr(c, -17, -7, 34, 13, 2);
  c.fillStyle = '#f4efe2'; c.fill();
  for (let i = 0; i < 3; i++) line(c, -13, -3 + i * 4, 13, -3 + i * 4, 'rgba(90,90,100,0.65)', 1.8);
  c.restore();
  drawCat(c, 462, 366, 0.92, '#e08a3c', !v.has('cat'));
  c.restore();

  // ---- platform lamp (difference: lit / dark) ----
  const lampOn = !v.has('lamp');
  line(c, 578, 432, 578, 292, '#2f4f4a', 7);
  ell(c, 578, 434, 16, 6, '#2f4f4a');
  c.beginPath();
  c.moveTo(578, 292);
  c.quadraticCurveTo(578, 272, 560, 268);
  c.strokeStyle = '#2f4f4a'; c.lineWidth = 6; c.stroke();
  if (lampOn) glow(c, 556, 282, 66, 'rgba(255,205,110,1)', 0.85);
  poly(c, [[542, 272], [570, 272], [564, 260], [548, 260]], '#2f4f4a');
  circ(c, 556, 282, 11, lampOn ? '#ffe9a8' : '#8fa3ad');
  c.strokeStyle = '#2f4f4a'; c.lineWidth = 2.6;
  c.beginPath(); c.arc(556, 282, 11, 0, Math.PI * 2); c.stroke();
  if (lampOn) circ(c, 552, 278, 3.6, '#fff8e0');

  // ---- string of small lanterns from roof to lamp ----
  c.save();
  c.beginPath();
  c.moveTo(452, 196);
  c.quadraticCurveTo(516, 238, 576, 284);
  c.strokeStyle = 'rgba(60,50,40,0.65)';
  c.lineWidth = 2;
  c.stroke();
  const lanternCols = ['#e9c46a', '#e88ca0', '#7fb3d5', '#a5c96a', '#f4a261'];
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const x = (1 - t) * (1 - t) * 452 + 2 * (1 - t) * t * 516 + t * t * 576;
    const y = (1 - t) * (1 - t) * 196 + 2 * (1 - t) * t * 238 + t * t * 284;
    glow(c, x, y + 9, 17, 'rgba(255,210,130,1)', 0.5);
    ell(c, x, y + 9, 6.5, 8.5, lanternCols[i % 5]);
    line(c, x - 6, y + 9, x + 6, y + 9, 'rgba(90,60,40,0.5)', 1.6);
  }
  c.restore();

  // ---- foreground grass tufts ----
  const rndGrass = seededRandom(2024);
  c.strokeStyle = '#5d8f47';
  c.lineWidth = 2.4;
  c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const gx = rndGrass() * PW;
    const gy = 452 + rndGrass() * 18;
    c.beginPath();
    c.moveTo(gx, gy);
    c.quadraticCurveTo(gx - 3, gy - 9, gx - 6, gy - 13);
    c.moveTo(gx, gy);
    c.quadraticCurveTo(gx + 1, gy - 10, gx + 3, gy - 15);
    c.stroke();
  }
  // warm dawn wash
  const wash = c.createLinearGradient(0, 0, PW, PH);
  wash.addColorStop(0, 'rgba(255,190,110,0.10)');
  wash.addColorStop(1, 'rgba(70,60,120,0.10)');
  c.fillStyle = wash;
  c.fillRect(0, 0, PW, PH);
}
