// Punto focal (`object-position`) de las imágenes que se recortan. Sin entrada: centrado.
// Separado de images.ts para poder probarlo sin importar los archivos de imagen. Las franjas que
// deben quedar a la vista se comprueban en src/lib/crop.test.ts.
export const imageFocus: Partial<Record<string, string>> = {
  // 1600×2400: de la flor (~25 %) a la mano (~83 %). El rostro, desenfocado, queda arriba.
  hero: '45% 40%',
  // 1600×2400: campana del estetoscopio y su tubo, ~35 % a ~70 % del alto.
  papanicolaou: '50% 55%',
  // 1600×2400: del diente de león (~13 %) a la mano (~75 %).
  'planificacion-familiar': '55% 35%',
  // 1600×1012 (horizontal): el rostro está en la mitad superior.
  menopausia: '60% 30%',
  // 900×1067: mostrador y puerta de vidrio, ~25 % a ~80 % del alto.
  consultorio: '40% 55%',
};

export function focusOf(slug: string): string | undefined {
  return imageFocus[slug];
}
