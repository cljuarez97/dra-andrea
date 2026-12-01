import { describe, expect, it } from 'vitest';
import { frameCropClass, verticalFocusRange } from './crop';
import { imageFocus } from '../data/focus';

describe('frameCropClass', () => {
  it('recorta solo las imágenes claramente verticales', () => {
    expect(frameCropClass({ width: 1600, height: 2400 })).toBe('frame-tall');
    expect(frameCropClass({ width: 1600, height: 1067 })).toBeUndefined();
    expect(frameCropClass({ width: 900, height: 1067 })).toBeUndefined(); // casi cuadrada: se deja natural
  });
});

describe('verticalFocusRange', () => {
  const photo = { width: 1600, height: 2400 };
  it('calcula el rango de object-position que deja ver una franja completa', () => {
    const r = verticalFocusRange(photo, 1, 0.13, 0.75);
    expect(r).not.toBeNull();
    expect(r!.min).toBeLessThanOrEqual(r!.max);
  });
  it('devuelve null si la franja no cabe', () => {
    expect(verticalFocusRange(photo, 16 / 9, 0.1, 0.9)).toBeNull();
  });
  it('sin recorte vertical cualquier posición vale', () => {
    expect(verticalFocusRange({ width: 1600, height: 900 }, 1, 0.1, 0.9)).toEqual({ min: 0, max: 1 });
  });

  // Franja (fracción del alto) que debe verse entera en 4:5 (móvil) y 1:1 (escritorio).
  it.each([
    ['hero', { width: 1600, height: 2400 }, 0.25, 0.83, [4 / 5]],
    ['papanicolaou', { width: 1600, height: 2400 }, 0.35, 0.7, [4 / 5, 1]],
    ['planificacion-familiar', { width: 1600, height: 2400 }, 0.13, 0.75, [4 / 5, 1]],
    ['consultorio', { width: 900, height: 1067 }, 0.25, 0.8, [4 / 5, 1]],
  ] as const)('el foco de %s mantiene el sujeto en el recorte', (slug, size, top, bottom, ratios) => {
    const y = Number(imageFocus[slug]!.split(' ')[1]!.replace('%', '')) / 100;
    for (const ratio of ratios) {
      const r = verticalFocusRange(size, ratio, top, bottom)!;
      expect(r, `${slug} ${ratio}`).not.toBeNull();
      expect(y).toBeGreaterThanOrEqual(r.min);
      expect(y).toBeLessThanOrEqual(r.max);
    }
  });
});
