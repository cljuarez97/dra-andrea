// Genera favicons, iconos PWA y la imagen para compartir (OG) a partir del monograma
// (src/assets/brand/mark.svg). Uso: `node scripts/brand-assets.mjs`.
//
// No añade dependencias: usa `sharp` (lo trae Astro) para rasterizar y `fontkitten` (lo trae Astro vía
// @capsizecss/unpack) para convertir el texto de la imagen OG en trazos con las fuentes del sitio, así el
// resultado no depende de las fuentes instaladas en la máquina.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url);
const fromRoot = (p) => new URL(p, root);
const astroRequire = createRequire(createRequire(fromRoot('package.json')).resolve('astro/package.json'));
const sharp = astroRequire('sharp');
const unpackRequire = createRequire(astroRequire.resolve('@capsizecss/unpack'));
const { create } = await import(unpackRequire.resolve('fontkitten'));

const C = {
  plum: '#5c2a4f',
  ivory: '#faf6f1',
  blush: '#f2e6e9',
  mauve: '#e2cdd5',
  ink: '#29232a',
  muted: '#665a63',
  sage: '#86a48f',
  sageInk: '#3d5e4b',
  sageSoft: '#dde7df',
};

// Trazos del monograma (mismos que mark.svg), en una rejilla de 48.
const A = 'M9.5 42C13 28.5 17.5 16 24 6.5C30.5 16 35 28.5 38.5 42';
const LEAF = 'M14.5 31C19.5 25.5 27.5 23.5 35 26.5C29.5 31.5 21.5 33 14.5 31Z';
const VEIN = 'M14.5 31C21 28.6 27.5 27.6 35 26.5';

/** Monograma en `size` px con origen (x, y). `weight` = grosor del trazo en unidades de la rejilla. */
function mark({ x, y, size, a, leafFill, leafStroke, weight = 1.75, vein = true }) {
  const s = size / 48;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${A}" stroke="${a}" stroke-width="${weight}"/>
    <path d="${LEAF}" fill="${leafFill}" stroke="${leafStroke}" stroke-width="${weight}"/>
    ${vein ? `<path d="${VEIN}" stroke="${leafStroke}" stroke-width="${weight * 0.55}"/>` : ''}
  </g>`;
}

/** Icono cuadrado: monograma claro sobre ciruela. `radius` 0 = a sangre (iOS y maskable lo recortan). */
function iconSvg(px, { radius = 0.22, scale = 0.74, weight = 2.4 } = {}) {
  const size = px * scale;
  const offset = (px - size) / 2;
  // Ópticamente el monograma pesa abajo (la hoja): se sube un poco.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${px} ${px}">
    <rect width="${px}" height="${px}" rx="${px * radius}" fill="${C.plum}"/>
    ${mark({ x: offset, y: offset - px * 0.02, size, a: C.ivory, leafFill: C.sageSoft, leafStroke: C.sageSoft, weight, vein: px >= 64 })}
  </svg>`;
}

const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

/** ICO con imágenes PNG embebidas (válido desde Windows Vista y en todos los navegadores). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); // planos
    e.writeUInt16LE(32, 6); // bits por píxel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

// ---------- Texto en trazos (imagen OG) ----------
const fontDir = fromRoot('node_modules/@fontsource-variable/');
const loadFont = (file) => create(readFileSync(new URL(file, fontDir)));
const petrona = loadFont('petrona/files/petrona-latin-wght-normal.woff2');
const petronaItalic = loadFont('petrona/files/petrona-latin-wght-italic.woff2');
const figtree = loadFont('figtree/files/figtree-latin-wght-normal.woff2');

/** Texto → trazos SVG con la línea base en `y`. `tracking` en em. Sin kerning (suficiente a este tamaño). */
function text(font, str, { x, y, size, fill, tracking = 0 }) {
  const s = size / font.unitsPerEm;
  let pen = 0;
  const paths = [];
  for (const glyph of font.glyphsForString(str)) {
    const d = glyph.path.toSVG();
    if (d) paths.push(`<path transform="translate(${(x + pen).toFixed(2)} ${y}) scale(${s} ${-s})" d="${d}"/>`);
    pen += glyph.advanceWidth * s + tracking * size;
  }
  return `<g fill="${fill}">${paths.join('')}</g>`;
}

function ogSvg() {
  const W = 1200;
  const H = 630;
  // Panel en forma de hoja a la derecha: esquina superior izquierda e inferior derecha redondeadas.
  const px = 720;
  const r = 220;
  const leafPanel = `M${px + r} 0H${W}V${H}H${px}V${r}A${r} ${r} 0 0 1 ${px + r} 0Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${C.ivory}"/>
    <path d="${leafPanel}" fill="${C.blush}"/>
    ${mark({ x: 790, y: 150, size: 330, a: C.plum, leafFill: C.sageSoft, leafStroke: C.sageInk, weight: 1.5 })}
    <rect x="80" y="150" width="56" height="2" fill="${C.sage}"/>
    ${text(figtree, 'GINECOLOGÍA Y OBSTETRICIA', { x: 80, y: 206, size: 22, fill: C.sageInk, tracking: 0.14 })}
    ${text(petrona, 'Clínica Ginecológica', { x: 76, y: 300, size: 66, fill: C.ink })}
    ${text(petronaItalic, 'Dra. Andrea', { x: 74, y: 400, size: 104, fill: C.plum })}
    ${text(figtree, 'Ciudad de Guatemala · Atención con cita previa', { x: 80, y: 500, size: 26, fill: C.muted })}
  </svg>`;
}

const out = (p, data) => {
  writeFileSync(fromRoot(p), data);
  console.log(`✓ ${p}`);
};

const small = { weight: 3.2, scale: 0.8 };
out('public/favicon.ico', ico([
  { size: 16, data: await png(iconSvg(16, small)) },
  { size: 32, data: await png(iconSvg(32, small)) },
  { size: 48, data: await png(iconSvg(48, small)) },
]));
out('public/favicon-32.png', await png(iconSvg(32, small)));
out('public/apple-touch-icon.png', await png(iconSvg(180, { radius: 0, scale: 0.66 })));
out('public/icon-192.png', await png(iconSvg(192)));
out('public/icon-512.png', await png(iconSvg(512)));
// Maskable: el contenido dentro del círculo seguro del 80 %; fondo a sangre.
out('public/icon-maskable-512.png', await png(iconSvg(512, { radius: 0, scale: 0.56 })));
out('src/assets/brand/og.jpg', await sharp(Buffer.from(ogSvg())).jpeg({ quality: 88, mozjpeg: true }).toBuffer());
