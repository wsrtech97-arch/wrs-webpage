// Datos del perfil profesional.
// Editá este archivo para actualizar el texto sin tocar los componentes.
// "photo: null" muestra el fondo degradado; poné una ruta como "/equipo/williams.jpg"
// (subiendo antes el archivo a public/equipo/) para usar una foto real.

export const founder = {
  name: "Williams Salazar Rivera",
  role: "Arquitecto | Fundador de WSR TECH",
  photo: "/equipo/cl.jpg",
  bio: "Arquitecto especializado en diseño, construcción y gestión de proyectos. Apasionado por la tecnología aplicada a la arquitectura y el desarrollo de infraestructura bajo metodología BIM.",
  highlights: [
    "Modelador y Coordinador BIM",
    "Diseño Arquitectónico y de Interiores",
    "Presupuestos y Planificación Eficiente",
    "Supervisión y Gestión Integral de Obras",
  ],
  stats: [
    { value: "10", label: "Proyectos Desarrollados" },
    { value: "+5", label: "Años de Experiencia" },
    { value: "100%", label: "Compromiso y Calidad" },
  ],
  // Contenido adicional que se muestra únicamente en la página de perfil completo (/equipo).
  fullProfile: {
    intro:
      "Con más de 5 años de trayectoria, Williams combina el diseño arquitectónico con procesos de construcción y coordinación técnica bajo metodología BIM, buscando que cada proyecto sea eficiente desde el modelo hasta la obra terminada.",
    trajectory: [
      {
        title: "Fundación de WSR TECH",
        desc: "Creación del estudio con foco en integrar arquitectura, tecnología BIM y construcción en un mismo equipo.",
      },
      {
        title: "Coordinación BIM en proyectos residenciales y corporativos",
        desc: "Modelado y coordinación multidisciplinaria para detectar interferencias y optimizar costos antes de construir.",
      },
      {
        title: "Gestión integral de obra",
        desc: "Supervisión de obra en campo, control de calidad y seguimiento de cronograma y presupuesto.",
      },
    ],
    specialties: [
      "Modelado BIM (arquitectónico, estructural, MEP)",
      "Diseño arquitectónico residencial y corporativo",
      "Diseño de interiores",
      "Planificación y presupuestos de obra",
      "Supervisión y gestión de construcción",
    ],
  },
};
