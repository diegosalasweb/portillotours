# Portillo Tours & Travel — Sitio Web

Sitio oficial de la agencia de tours y traslados del Hotel Portillo (Ski Portillo), Chile.

## Stack

- [Astro](https://astro.build) v7
- [Tailwind CSS](https://tailwindcss.com) v4 (tokens vía `@theme` en CSS)
- Content Collections de Astro (programas/tours)
- Deploy en [Netlify](https://netlify.com)

## Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

El sitio queda disponible en `http://localhost:4321`.

## Agregar un nuevo programa (tour)

1. Crea un archivo `.md` en `src/content/programas/`:

```markdown
---
title: "Nombre del Tour"
slug: "nombre-del-tour"           # usado en la URL: /programas/nombre-del-tour
image: "/images/programas/nombre-del-tour.jpg"
summary: "Texto corto que aparece en la tarjeta (1-2 oraciones)."
duration: "Medio día (aprox. 5 horas)"
includes:
  - "Traslado privado"
  - "Tour guiado"
  - "Degustación incluida"
order: 10                         # controla el orden en la grilla
---

## Descripción completa en Markdown

Escribe aquí el contenido detallado del tour...
```

2. Agrega la imagen a `public/images/programas/`.
3. El tour aparece automáticamente en `/programas` y en `/programas/[slug]`.

## Estructura de archivos

```
src/
  components/
    Header.astro        — Cabecera sticky con menú hamburguesa
    Footer.astro        — Pie de página con columnas y newsletter
    ProgramCard.astro   — Tarjeta de tour (imagen 4:3, título, resumen)
  content/
    programas/          — Un .md por tour
  layouts/
    Layout.astro        — Layout global con SEO, Header y Footer
  pages/
    index.astro         — Home
    programas/
      index.astro       — Listado de todos los programas
      [slug].astro      — Detalle de cada programa
    contacto.astro      — Formulario Netlify Forms + contacto directo
    sobre-nosotros.astro
  styles/
    global.css          — Tokens de diseño (@theme) + clases globales
public/
  images/
    hero-banner.png
    tours-guiados.png
    programas/          — Imágenes de cada tour
```

## Deploy en Netlify

1. `git init && git add . && git commit -m "init"`
2. Conectar el repositorio en Netlify
3. Build command: `npm run build` — Publish directory: `dist`

El archivo `netlify.toml` ya tiene la configuración correcta.
El formulario de contacto usa Netlify Forms (`data-netlify="true"`); funciona automáticamente al desplegar.
