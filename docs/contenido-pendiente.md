# Contenido que debe entregar la clínica

El sitio no muestra estos datos mientras falten. Al completarlos en `src/data/content.ts` (quitando los
`[pendiente…]`) aparecen solos. En desarrollo (`pnpm dev`) se ven marcados.

## Antes de publicar

- [ ] **La doctora debe revisar y aprobar** la sección "Qué es" de cada servicio y sus fuentes (`about` en `content.ts`).
- [ ] Apellido, título, especialidad, universidad y número de colegiado de la doctora (`site.doctor`)
- [ ] Licencia sanitaria MSPAS (pie de página)
- [ ] Dirección completa, código postal y coordenadas del edificio (`visit`; hoy `geo` es el centro de la ciudad)
- [ ] Teléfono, correo, número de WhatsApp (`site.whatsapp`) y cuenta de Instagram
- [ ] Precio de la consulta y de los demás servicios
- [ ] Tiempo de respuesta que la clínica puede prometer
- [ ] Revisión del aviso de privacidad por un abogado y plazo de conservación de datos
- [ ] En Bichitech: servicios reservables con los mismos nombres que `bookableServices`, horario y web autorizada

## Fotos

Las fotos actuales son de demostración (Unsplash, `docs/creditos-fotos.md`) y ninguna es de la clínica.

- [ ] Fotos del consultorio y de la recepción (reemplazan `consultorio.jpg`)
- [ ] Foto de la doctora para "Quién te atiende", con su autorización
- [ ] Fotos propias para cada servicio, si la clínica las tiene

## Datos médicos de cada servicio

Duración, estudios incluidos, tiempos de entrega de resultados, manejo de molestias, cuidados posteriores
y fechas de control. Los debe escribir o aprobar la doctora.

- [ ] Consulta ginecológica
- [ ] Control prenatal (estudios por trimestre, control posparto)
- [ ] Prevención y detección temprana (Papanicolaou, colposcopía, biopsia)
- [ ] Planificación familiar (técnica, anestesia local, duración por producto registrado)
- [ ] Consulta de menopausia

## Cuentas

- [ ] Umami: crear la cuenta y pegar `src` y `websiteId` en `site.analytics`
- [ ] Dominio propio (quita `/dra-andrea-landing` de la dirección; cambia `site` y `base`)
- [ ] Search Console y Perfil de Empresa de Google de la clínica (ver `docs/seo-geo.md`)
