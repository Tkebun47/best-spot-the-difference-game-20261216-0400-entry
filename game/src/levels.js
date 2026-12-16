// The three rounds of STASIUN KECIL: DUA PAGI. Each difference is a small,
// plausible variant of one painted element; coordinates are in the 600x472
// panel space shared by both panels, so a click on either side matches.

import { paintStation } from './scene-station.js';
import { paintWorkshop } from './scene-workshop.js';
import { paintLibrary } from './scene-library.js';

export const LEVELS = [
  {
    id: 'stasiun',
    name: 'Stasiun Pagi',
    sub: 'Dua pagi di stasiun kecil — kereta pertama belum berangkat.',
    time: 180,
    hints: 3,
    paint: paintStation,
    diffs: [
      { id: 'birds', x: 416, y: 78, r: 44, label: 'Jumlah burung di langit' },
      { id: 'clock', x: 196, y: 224, r: 30, label: 'Jarum jam peron' },
      { id: 'cart', x: 282, y: 308, r: 48, label: 'Warna tenda gerobak kopi' },
      { id: 'signal', x: 212, y: 358, r: 30, label: 'Lampu sinyal rel' },
      { id: 'umbrella', x: 404, y: 330, r: 44, label: 'Payung terbuka atau tertutup' },
      { id: 'cat', x: 462, y: 362, r: 42, label: 'Kucing di bangku' },
      { id: 'lamp', x: 556, y: 282, r: 38, label: 'Lampu peron menyala' },
    ],
  },
  {
    id: 'bengkel',
    name: 'Bengkel Sepeda',
    sub: 'Sepeda pelanggan hampir selesai — periksa sebelum diambil.',
    time: 240,
    hints: 3,
    paint: paintWorkshop,
    diffs: [
      { id: 'clock', x: 300, y: 82, r: 34, label: 'Jam dinding bengkel' },
      { id: 'poster', x: 516, y: 104, r: 48, label: 'Gambar di poster' },
      { id: 'bulb', x: 438, y: 140, r: 38, label: 'Lampu gantung' },
      { id: 'wrench', x: 250, y: 196, r: 32, label: 'Kunci inggris di papan alat' },
      { id: 'flower', x: 132, y: 262, r: 36, label: 'Warna bunga di meja' },
      { id: 'bell', x: 406, y: 274, r: 28, label: 'Bel sepeda' },
      { id: 'tires', x: 66, y: 392, r: 46, label: 'Tumpukan ban' },
      { id: 'toolbox', x: 152, y: 420, r: 44, label: 'Kotak perkakas' },
      { id: 'cat', x: 516, y: 396, r: 42, label: 'Kucing di bantal' },
    ],
  },
  {
    id: 'perpustakaan',
    name: 'Perpustakaan Malam',
    sub: 'Lampu baca menyala, bulan naik — sebelas hal berubah diam-diam.',
    time: 300,
    hints: 3,
    paint: paintLibrary,
    diffs: [
      { id: 'clock', x: 300, y: 38, r: 30, label: 'Jam di atas jendela' },
      { id: 'moon', x: 290, y: 122, r: 42, label: 'Bentuk bulan' },
      { id: 'stars', x: 348, y: 90, r: 32, label: 'Bintang paling terang' },
      { id: 'book', x: 96, y: 172, r: 32, label: 'Buku berbintang di rak' },
      { id: 'plant', x: 540, y: 140, r: 42, label: 'Bunga tanaman gantung' },
      { id: 'lamp', x: 240, y: 318, r: 42, label: 'Lampu baca' },
      { id: 'candles', x: 392, y: 330, r: 36, label: 'Jumlah lilin' },
      { id: 'openbook', x: 338, y: 354, r: 34, label: 'Gambar di buku terbuka' },
      { id: 'cushion', x: 162, y: 362, r: 32, label: 'Warna bantal kursi' },
      { id: 'cat', x: 112, y: 372, r: 40, label: 'Kucing di kursi baca' },
      { id: 'globe', x: 494, y: 356, r: 46, label: 'Warna benua di globe' },
    ],
  },
];
