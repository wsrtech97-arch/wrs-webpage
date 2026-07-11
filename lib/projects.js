// Datos locales de proyectos.
// Mientras no conectes Storyblok, esta lista es la que se muestra en el portafolio
// (tanto los "Destacados" en el inicio, como el listado completo en /proyectos).
//
// "category" define en qué pestaña de filtro aparece cada proyecto (Casas, Edificios, etc).
// Para crear una categoría nueva, no hay que configurar nada aparte: simplemente le
// ponés ese valor en "category" a un proyecto y el filtro aparece solo en /proyectos.
//
// Para agregar un proyecto nuevo sin CMS: copiá un bloque y editá los campos.
// Si querés poner una foto real, agregá el archivo en /public/proyectos y poné su ruta
// en "image" (ej: "/proyectos/casa-bi.jpg"). Si dejás "image: null" se muestra el fondo degradado.

export const projects = [
  {
    id: "casa-bi",
    category: "casas",
    tag: "Vivienda Unifamiliar — Santa Cruz, Bolivia",
    title: "Casa B.I.",
    description:
      "Vivienda unifamiliar de líneas limpias y volumetría contemporánea, pensada para maximizar luz natural y ventilación cruzada.",
    image: "/proyectos/house.jpeg",
  },
  {
    id: "edificio-vista-verde",
    category: "edificios",
    tag: "Edificio Residencial — Santa Cruz, Bolivia",
    title: "Edificio Vista Verde",
    description:
      "Torre residencial de uso mixto con áreas comunes integradas y fachada optimizada para eficiencia energética.",
    image: "/proyectos/built.jpeg",
  },
  {
    id: "oficina-corporativa-wsr",
    category: "oficinas",
    tag: "Oficinas — Santa Cruz, Bolivia",
    title: "Oficina Corporativa WSR",
    description:
      "Espacio de trabajo corporativo diseñado bajo metodología BIM, coordinando arquitectura, instalaciones y mobiliario desde el modelo.",
    image: "/proyectos/built.jpeg",
  },
  {
    id: "interiorismo-minimal",
    category: "interiores",
    tag: "Diseño de Interiores — Santa Cruz, Bolivia",
    title: "Interiorismo Minimal",
    description:
      "Intervención de interiorismo minimalista: paleta neutra, materiales nobles y mobiliario a medida para un ambiente sereno.",
    image: "/proyectos/house.jpeg",
  },
];
