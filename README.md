# dra-andrea-landing

Sitio de la Clínica Ginecológica Dra. Andrea: ginecología y obstetricia en Ciudad de Guatemala, con solicitud de citas en línea a través de Bichitech.

- Astro 7 estático + Tailwind CSS 4, PWA instalable.
- Identidad: vino-baya, frambuesa, rosa antiguo, durazno, oro viejo y pergamino; Bodoni Moda + Figtree; monograma «A» con hoja y capullo (`src/assets/brand/mark.svg`).
- Reservas: define `PUBLIC_BOOKING_API` (`https://…/api/public/<clínica>`) en el build para conectar con la API pública de Bichitech.

```sh
pnpm install
pnpm dev      # http://localhost:4321/dra-andrea-landing/
pnpm test && pnpm check && pnpm build
```

Convenciones, tokens y estructura: `CLAUDE.md`. Contenido que falta: `docs/contenido-pendiente.md`. Créditos de las fotos: `docs/creditos-fotos.md`.
