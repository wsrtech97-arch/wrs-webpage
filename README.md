# WSR TECH — Sitio web (Next.js)

Este proyecto es tu página original migrada a **Next.js**, dividida en componentes,
con el **mismo diseño exacto** (mismos colores, tipografías y layout) más algunas
mejoras: menú funcional en celular, animaciones al hacer scroll, sección de
contacto, y una capa de datos lista para conectar **Storyblok** cuando quieras.

## Qué cambió respecto al HTML original

- El HTML se dividió en componentes reutilizables: `Header`, `Hero`, `Services`,
  `Founder`, `Portfolio`, `ProjectCard`, `Contact`, `Footer`.
- El menú ahora funciona en celular (antes no colapsaba y se veía roto en pantallas chicas),
  y resalta automáticamente la sección en la que estás mientras hacés scroll.
- **Foto de fondo en el Hero** con velo oscuro (`public/hero.jpg`) y un efecto sutil de
  parallax al scrollear.
- **Sección "Extraordinario"** (`components/Services.jsx`) con 3 tarjetas de servicio
  (Arquitectura, BIM, Construcción).
- **Perfil del fundador** (`components/Founder.jsx` + `lib/founder.js`) en el inicio, con un
  botón "Ver Perfil Completo" que lleva a una página aparte: `/equipo`.
- **Proyectos por categoría**: los proyectos tienen un campo `category`
  (`lib/projects.js`) y en `/proyectos` aparecen pestañas de filtro ("Casas", "Edificios",
  "Oficinas", "Interiores", etc.) que se generan solas — agregar una categoría nueva es
  tan simple como ponerle ese valor a un proyecto.
- El inicio muestra solo los proyectos "Destacados"; el link **"Ver todos los
  proyectos"** lleva a la página completa `/proyectos` con los filtros.
- **Transiciones en toda la página** con `framer-motion`: los títulos y tarjetas aparecen
  con una animación al hacer scroll, las tarjetas se reordenan con una transición suave
  al cambiar de categoría, y las fotos tienen un leve zoom al pasar el mouse.
- **Datos de contacto centralizados** en `lib/site.js` (teléfono, email, redes sociales,
  WhatsApp) — se usan en el Footer y en el botón flotante de WhatsApp.
- Se agregó una sección de **Contacto** con formulario (ver `GUIA_GIT_VERCEL.md`
  para activarlo con Formspree, gratis).
- Metadatos SEO básicos (título, descripción) en `app/layout.js`.
- Preparado para traer contenido desde **Storyblok** sin tocar el diseño (ver
  `GUIA_STORYBLOK.md`). Mientras no configures Storyblok, el sitio funciona
  igual con los datos locales.

## Páginas del sitio

| Página | Ruta | Qué muestra |
|---|---|---|
| Inicio | `/` | Hero, servicios, perfil resumido, proyectos destacados, contacto |
| Todos los proyectos | `/proyectos` | Todos los proyectos con filtro por categoría |
| Perfil completo | `/equipo` | Bio extendida, trayectoria y especialidades de Williams |

## Estructura del proyecto

```
estudio-arq/
├── app/
│   ├── layout.js         → metadatos y estructura HTML raíz (+ botón de WhatsApp)
│   ├── page.js           → arma la página de inicio uniendo todos los componentes
│   ├── globals.css       → todo el CSS (diseño original + mejoras)
│   ├── proyectos/page.js → página "Todos los Proyectos" (con filtro por categoría)
│   └── equipo/page.js    → página de perfil completo de Williams
├── components/
│   ├── Header.jsx         → menú de navegación (con versión mobile)
│   ├── Hero.jsx
│   ├── Services.jsx       → sección "Extraordinario" (Arquitectura / BIM / Construcción)
│   ├── Founder.jsx        → resumen del perfil, en el inicio
│   ├── Portfolio.jsx      → proyectos destacados + link a "/proyectos"
│   ├── PortfolioGrid.jsx  → grid con filtro por categoría (usado en inicio y /proyectos)
│   ├── ProjectCard.jsx
│   ├── SectionTitle.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── WhatsAppButton.jsx
├── lib/
│   ├── projects.js       → tus proyectos en formato simple (sin CMS)
│   ├── founder.js        → texto del perfil profesional (editable sin tocar componentes)
│   ├── site.js            → teléfono, email, ubicación y redes sociales
│   └── storyblok.js      → trae datos de Storyblok si hay token, si no usa projects.js
├── public/
│   ├── hero.jpg           → foto de fondo del Hero
│   └── proyectos/         → subí acá las fotos reales de tus proyectos
└── .env.local.example    → copiar como .env.local para usar Storyblok
```

## Probarlo en tu computadora

Necesitás tener instalado [Node.js](https://nodejs.org) (versión 18 o superior).

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000` — vas a ver el sitio funcionando con los datos de
`lib/projects.js`.

## Agregar un proyecto nuevo (sin tocar diseño)

Abrí `lib/projects.js` y copiá un bloque como este, cambiando los datos:

```js
{
  id: "casa-nueva",
  category: "casas",              // o "edificios" — si ponés una categoría nueva, la pestaña aparece sola
  tag: "Vivienda Unifamiliar",
  title: "Casa del Bosque",
  description: "Descripción corta del proyecto...",
  image: "/proyectos/casa-del-bosque.jpg", // o null para el fondo degradado
}
```

Si ponés una imagen, primero subila a `public/proyectos/`.

## Editar el perfil profesional o los datos de contacto

- Texto del perfil (bio, logros, trayectoria, especialidades) → `lib/founder.js`
- Teléfono, email, ubicación y redes sociales → `lib/site.js`
- Foto del perfil: subí el archivo a `public/equipo/` y poné la ruta en el campo
  `photo` de `lib/founder.js` (ej. `"/equipo/williams.jpg"`).

Ninguno de estos cambios requiere tocar los componentes.

## Próximos pasos

1. **`GUIA_GIT_VERCEL.md`** — cómo subir este código a GitHub y publicarlo gratis en Vercel.
2. **`GUIA_STORYBLOK.md`** — cómo conectar el editor visual (arrastrar y soltar) para
   administrar proyectos sin tocar código, una vez que el sitio ya esté online.
