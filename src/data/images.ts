// Fotos de ambiente (Unsplash, de demostración: créditos en docs/creditos-fotos.md). Para reemplazar una,
// sobrescribe el archivo en `src/assets/ambient/` con el mismo nombre (o cambia aquí el import si cambia
// la extensión). Ninguna foto representa a la Dra. Andrea ni a su equipo.
import type { ImageMetadata } from 'astro';
import hero from '../assets/ambient/hero.jpg';
import consultaGinecologica from '../assets/ambient/consulta-ginecologica.jpg';
import ultrasonido from '../assets/ambient/ultrasonido.jpg';
import papanicolaou from '../assets/ambient/papanicolaou.jpg';
import planificacionFamiliar from '../assets/ambient/planificacion-familiar.jpg';
import menopausia from '../assets/ambient/menopausia.jpg';
import embarazo from '../assets/ambient/control-prenatal.jpg';
import consultorio from '../assets/ambient/consultorio.jpg';

export const images = {
  hero,
  // Una por servicio: la clave es el `slug` del servicio en content.ts.
  'consulta-ginecologica': consultaGinecologica,
  // La foto del ultrasonido impreso representa mejor el control prenatal que la del vientre.
  'control-prenatal': ultrasonido,
  papanicolaou,
  'planificacion-familiar': planificacionFamiliar,
  menopausia,
  // Ambiente para "Cómo es tu atención" (archivo control-prenatal.jpg: vientre con manos).
  embarazo,
  // PROVISIONAL: recepción de stock, no es el consultorio real. Reemplazar por una foto propia.
  consultorio,
} satisfies Record<string, ImageMetadata>;

export type ImageSlug = keyof typeof images;

/** Imagen de un servicio por su `slug`. */
export function treatmentImage(slug: string): ImageMetadata {
  const img = (images as Record<string, ImageMetadata>)[slug];
  if (!img) throw new Error(`Falta la imagen del servicio "${slug}" en src/data/images.ts`);
  return img;
}
