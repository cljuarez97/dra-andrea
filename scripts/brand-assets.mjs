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

// Mismos valores que los tokens de src/styles/global.css.
const C = {
  berry: '#7e1d48',
  raspberry: '#b02a5b',
  ivory: '#fbf3ea',
  paper: '#fffaf4',
  blush: '#f8e2df',
  rose: '#e9c0c5',
  ink: '#2b1a22',
  muted: '#6c5460',
  gold: '#b8925a',
  goldLight: '#d9b77e',
};

// Trazos del monograma (mismos que mark.svg), en una rejilla de 48.
const A = 'M9.5 42C13 28.5 17.5 16 24 6.5C30.5 16 35 28.5 38.5 42';
const LEAF = 'M14.5 31C19.5 25.5 27.5 23.5 35 26.5C29.5 31.5 21.5 33 14.5 31Z';
const VEIN = 'M14.5 31C21 28.6 27.5 27.6 35 26.5';
const BUD = { cx: 24, cy: 4, r: 1.6 };

/** Monograma en `size` px con origen (x, y). `weight` = grosor del trazo en unidades de la rejilla. */
function mark({ x, y, size, a, leafFill, leafStroke, bud, weight = 1.75, vein = true }) {
  const s = size / 48;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${A}" stroke="${a}" stroke-width="${weight}"/>
    <path d="${LEAF}" fill="${leafFill}" stroke="${leafStroke}" stroke-width="${weight}"/>
    ${vein ? `<path d="${VEIN}" stroke="${leafStroke}" stroke-width="${weight * 0.55}"/>` : ''}
    ${bud ? `<circle cx="${BUD.cx}" cy="${BUD.cy}" r="${BUD.r * (weight / 1.75)}" fill="${bud}"/>` : ''}
  </g>`;
}

/** Icono cuadrado: monograma marfil (hoja de rosa antiguo, capullo en oro claro) sobre baya. `radius` 0 = a sangre (iOS y maskable lo recortan). */
function iconSvg(px, { radius = 0.22, scale = 0.74, weight = 2.4 } = {}) {
  const size = px * scale;
  const offset = (px - size) / 2;
  // Con el capullo en el vértice el monograma queda alto: se baja un poco para centrarlo ópticamente.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${px} ${px}">
    <rect width="${px}" height="${px}" rx="${px * radius}" fill="${C.berry}"/>
    ${mark({ x: offset, y: offset + px * 0.03, size, a: C.ivory, leafFill: C.rose, leafStroke: C.rose, bud: px >= 32 ? C.goldLight : null, weight, vein: px >= 64 })}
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
const bodoni = create(readFileSync(fromRoot('node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-500-normal.woff2')));
const bodoniItalic = create(readFileSync(fromRoot('node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-400-italic.woff2')));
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
  // Panel rubor a la derecha con una ventana en arco de rosa antiguo, su contorno en oro desplazado
  // y el monograma dentro, como en el hero del sitio.
  const panelX = 700;
  const ax = 790;
  const aw = 330;
  const r = aw / 2;
  const top = 96;
  const arch = (x, y, w) => `M${x} ${H + 10}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${H + 10}Z`;
  // Festón del borde izquierdo del panel: semicírculos de rubor hacia la izquierda.
  const sr = 9;
  const scallops = Array.from({ length: Math.ceil(H / (sr * 2)) + 1 }, (_, i) => `<circle cx="${panelX}" cy="${i * sr * 2 + sr}" r="${sr}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${C.ivory}"/>
    <rect x="${panelX}" width="${W - panelX}" height="${H}" fill="${C.blush}"/>
    <g fill="${C.blush}">${scallops}</g>
    <path d="${arch(ax, top, aw)}" fill="${C.rose}"/>
    <path d="${arch(ax - 16, top - 16, aw)}" fill="none" stroke="${C.gold}" stroke-width="2"/>
    ${mark({ x: ax + r - 120, y: top + 120, size: 240, a: C.berry, leafFill: C.paper, leafStroke: C.raspberry, bud: C.raspberry, weight: 1.5 })}
    <rect x="80" y="150" width="56" height="2" fill="${C.gold}"/>
    ${text(figtree, 'GINECOLOGÍA Y OBSTETRICIA', { x: 80, y: 206, size: 22, fill: C.raspberry, tracking: 0.18 })}
    ${text(bodoni, 'Clínica Ginecológica', { x: 76, y: 300, size: 60, fill: C.ink })}
    ${text(bodoniItalic, 'Dra. Andrea', { x: 74, y: 400, size: 104, fill: C.berry })}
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
