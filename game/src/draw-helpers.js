// Shared canvas painting helpers for STASIUN KECIL: DUA PAGI.
// Every scene is painted procedurally in a 600x472 panel space; a seeded
// random generator keeps panel A and panel B identical except for the
// deliberate differences.

export const PW = 600;
export const PH = 472;

export function seededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.lineTo(x + w - rad, y);
  c.arcTo(x + w, y, x + w, y + rad, rad);
  c.lineTo(x + w, y + h - rad);
  c.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  c.lineTo(x + rad, y + h);
  c.arcTo(x, y + h, x, y + h - rad, rad);
  c.lineTo(x, y + rad);
  c.arcTo(x, y, x + rad, y, rad);
  c.closePath();
}

export function circ(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, stroke, width = 2, cap = 'round') {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = cap;
  c.stroke();
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function vGrad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
}

export function glow(c, x, y, r, color, alpha = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

export function softShadow(c, x, y, rx, ry, alpha = 0.28) {
  ell(c, x, y, rx, ry, `rgba(20,16,30,${alpha})`);
}

export function label(c, text, x, y, size, color, align = 'center', weight = 'bold', family = 'Georgia, serif') {
  c.save();
  c.font = `${weight} ${size}px ${family}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = color;
  c.fillText(text, x, y);
  c.restore();
}

export function speckle(c, seed, x, y, w, h, n, color, alpha, maxR = 2.2) {
  const rnd = seededRandom(seed);
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const px = x + rnd() * w;
    const py = y + rnd() * h;
    c.beginPath();
    c.arc(px, py, 0.6 + rnd() * maxR, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

export function drawClock(c, x, y, r, hour, minute, rim = '#5a3d2b', face = '#fdf6e3') {
  softShadow(c, x + 3, y + 5, r * 0.95, r * 0.5, 0.22);
  circ(c, x, y, r, rim);
  circ(c, x, y, r * 0.86, face);
  circ(c, x, y, r * 0.86, null);
  c.strokeStyle = 'rgba(90,61,43,0.35)';
  c.lineWidth = 1.5;
  c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(c,
      x + Math.sin(a) * r * (big ? 0.66 : 0.74), y - Math.cos(a) * r * (big ? 0.66 : 0.74),
      x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8,
      '#5a3d2b', big ? 3 : 1.6);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
  const ma = (minute / 60) * Math.PI * 2;
  line(c, x, y, x + Math.sin(ha) * r * 0.48, y - Math.cos(ha) * r * 0.48, '#33302e', Math.max(3, r * 0.13));
  line(c, x, y, x + Math.sin(ma) * r * 0.72, y - Math.cos(ma) * r * 0.72, '#33302e', Math.max(2, r * 0.09));
  circ(c, x, y, Math.max(2.4, r * 0.11), '#b03a2e');
}

// A small cat, sitting up awake or curled asleep. Used in all three scenes
// with different coats; the awake/sleeping change is one difference each time.
export function drawCat(c, x, y, s, coat, awake, flip = 1) {
  c.save();
  c.translate(x, y);
  c.scale(flip * s, s);
  softShadow(c, 0, 26, 34, 8, 0.25);
  const dark = 'rgba(0,0,0,0.18)';
  if (awake) {
    // tail curving around the side
    c.beginPath();
    c.moveTo(18, 22);
    c.quadraticCurveTo(42, 18, 38, -6);
    c.quadraticCurveTo(36, -16, 28, -14);
    c.quadraticCurveTo(30, 4, 12, 12);
    c.closePath();
    c.fillStyle = coat; c.fill();
    ell(c, 0, 8, 21, 24, coat);                 // body
    ell(c, 0, 16, 12, 15, 'rgba(255,255,255,0.35)'); // chest
    ell(c, -11, 28, 9, 5, coat);                // paws
    ell(c, 11, 28, 9, 5, coat);
    circ(c, 0, -24, 17, coat);                   // head
    poly(c, [[-15, -34], [-17, -50], [-4, -40]], coat);  // ears
    poly(c, [[15, -34], [17, -50], [4, -40]], coat);
    poly(c, [[-13, -37], [-14, -46], [-7, -39]], '#e8a0a8');
    poly(c, [[13, -37], [14, -46], [7, -39]], '#e8a0a8');
    circ(c, -6.5, -25, 2.6, '#232323');          // open eyes
    circ(c, 6.5, -25, 2.6, '#232323');
    circ(c, -5.6, -26, 0.9, '#ffffff');
    circ(c, 7.4, -26, 0.9, '#ffffff');
    poly(c, [[-2.4, -19], [2.4, -19], [0, -16]], '#c96f7b'); // nose
    c.beginPath(); c.arc(0, -15, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    c.strokeStyle = dark; c.lineWidth = 1.6; c.stroke();
    for (const sgn of [-1, 1]) {                 // whiskers
      line(c, sgn * 8, -19, sgn * 24, -21, 'rgba(60,50,50,0.55)', 1.1);
      line(c, sgn * 8, -16, sgn * 23, -14, 'rgba(60,50,50,0.55)', 1.1);
    }
    // tabby stripes
    c.strokeStyle = dark; c.lineWidth = 3; c.lineCap = 'round';
    for (const dx of [-12, 0, 12]) {
      c.beginPath(); c.moveTo(dx, -40); c.lineTo(dx, -34); c.stroke();
    }
  } else {
    ell(c, 0, 14, 34, 17, coat);                 // curled body
    ell(c, -4, 8, 26, 13, 'rgba(255,255,255,0.16)');
    circ(c, 22, 10, 14, coat);                   // resting head
    poly(c, [[12, 0], [11, -13], [21, -5]], coat);
    poly(c, [[28, -1], [33, -13], [35, 2]], coat);
    c.beginPath();                               // closed eye curve
    c.arc(24, 10, 5, 0.1 * Math.PI, 0.8 * Math.PI);
    c.strokeStyle = 'rgba(35,30,30,0.8)'; c.lineWidth = 2; c.stroke();
    poly(c, [[31, 15], [35, 15], [33, 18]], '#c96f7b');
    c.beginPath();                               // tail wrapping the curl
    c.moveTo(-32, 22);
    c.quadraticCurveTo(0, 36, 30, 26);
    c.quadraticCurveTo(0, 28, -28, 16);
    c.closePath();
    c.fillStyle = coat; c.fill();
    c.strokeStyle = dark; c.lineWidth = 3; c.lineCap = 'round';
    for (const dx of [-20, -8, 4]) {
      c.beginPath(); c.moveTo(dx, 0); c.quadraticCurveTo(dx + 3, 10, dx, 20); c.stroke();
    }
    label(c, 'z', 44, -14, 17, 'rgba(70,90,140,0.85)');
    label(c, 'z', 56, -30, 23, 'rgba(70,90,140,0.65)');
    label(c, 'Z', 72, -52, 30, 'rgba(70,90,140,0.45)');
  }
  c.restore();
}

export function drawBird(c, x, y, s, color) {
  c.save();
  c.strokeStyle = color;
  c.lineWidth = 2.4 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 11 * s, y);
  c.quadraticCurveTo(x - 5 * s, y - 7 * s, x, y);
  c.quadraticCurveTo(x + 5 * s, y - 7 * s, x + 11 * s, y);
  c.stroke();
  c.restore();
}

export function drawCloud(c, x, y, s, color, alpha = 0.9) {
  c.save();
  c.globalAlpha = alpha;
  ell(c, x, y, 46 * s, 17 * s, color);
  ell(c, x - 30 * s, y + 5 * s, 30 * s, 13 * s, color);
  ell(c, x + 32 * s, y + 5 * s, 32 * s, 14 * s, color);
  ell(c, x + 2 * s, y - 12 * s, 30 * s, 16 * s, color);
  c.restore();
}

export function drawPlantPot(c, x, y, s, potColor, leafColor, flowerColor) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const rnd = seededRandom(77);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 1.7;
    const len = 26 + rnd() * 20;
    const ex = Math.cos(a) * len;
    const ey = Math.sin(a) * len;
    line(c, 0, -8, ex, ey, leafColor, 3.4);
    ell(c, ex, ey, 8, 4.5, leafColor, a);
  }
  if (flowerColor) {
    for (const [fx, fy] of [[-16, -34], [4, -46], [18, -30], [-2, -26]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circ(c, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4.4, flowerColor);
      }
      circ(c, fx, fy, 3.2, '#ffd94d');
    }
  }
  poly(c, [[-17, -10], [17, -10], [12, 20], [-12, 20]], potColor);
  rr(c, -19, -16, 38, 10, 3);
  c.fillStyle = potColor; c.fill();
  c.restore();
}

export function woodPlanks(c, x, y, w, h, base, dark, rows) {
  c.fillStyle = base;
  c.fillRect(x, y, w, h);
  const rh = h / rows;
  for (let i = 0; i < rows; i++) {
    if (i % 2 === 0) { c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(x, y + i * rh, w, rh); }
    line(c, x, y + i * rh, x + w, y + i * rh, dark, 2);
  }
  speckle(c, 991, x, y, w, h, 90, dark, 0.16, 1.6);
}
