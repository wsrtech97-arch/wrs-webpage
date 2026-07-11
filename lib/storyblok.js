import StoryblokClient from "storyblok-js-client";
import { projects as localProjects } from "./projects";

const token = process.env.STORYBLOK_TOKEN;

/**
 * getProjects()
 * - Si NO hay STORYBLOK_TOKEN configurado -> usa lib/projects.js (modo local, sin CMS).
 * - Si HAY token -> trae los proyectos publicados en Storyblok, carpeta "proyectos/".
 * - Si Storyblok falla por cualquier motivo -> vuelve a los datos locales (nunca rompe el sitio).
 *
 * Esto te permite probar el sitio hoy mismo sin CMS, y conectar Storyblok más adelante
 * sin tener que tocar los componentes visuales.
 */
export async function getProjects() {
  if (!token) {
    return localProjects;
  }

  try {
    const client = new StoryblokClient({ accessToken: token });
    const { data } = await client.get("cdn/stories", {
      starts_with: "proyectos/",
      version: "published",
    });

    if (!data?.stories?.length) {
      return localProjects;
    }

    return data.stories.map((story) => ({
      id: story.uuid,
      category: story.content.category || "otros",
      tag: story.content.tag || "",
      title: story.content.title || story.name,
      description: story.content.description || "",
      image: story.content.image?.filename || null,
    }));
  } catch (error) {
    console.error("No se pudo obtener contenido de Storyblok, usando datos locales:", error.message);
    return localProjects;
  }
}
