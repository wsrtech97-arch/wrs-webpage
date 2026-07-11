# Guía: Conectar Storyblok (editor visual de arrastrar y soltar)

El código ya está preparado para esto (`lib/storyblok.js`). Mientras no sigas
esta guía, el sitio funciona igual usando `lib/projects.js`. Cuando conectes
Storyblok, vas a poder agregar proyectos nuevos desde un panel visual, sin
tocar código ni volver a hacer `git push` manualmente.

---

## 1. Crear la cuenta y el espacio

1. Andá a https://www.storyblok.com y creá una cuenta gratis (plan "Free / Community", **para siempre gratis**, pensado justo para este tipo de proyecto).
2. Al crear tu primer "Space", elegí un nombre, por ejemplo `estudio-arq`.

---

## 2. Crear el modelo de contenido "Proyecto"

Esto define qué campos vas a poder llenar para cada proyecto (título, foto, etc.).

1. En el menú lateral: **Block Library → New Block**.
2. Nombre del bloque: `proyecto`. Tipo: **Content Type** (Nestable no hace falta).
3. Agregá estos campos (botón "New Field" dentro del bloque):

   | Nombre del campo | Tipo         | Notas |
   |---|---|---|
   | `title`       | Text          | Título del proyecto |
   | `category`    | Text          | `casas`, `edificios`, o la que quieras — en minúscula y sin espacios. Genera la pestaña de filtro sola |
   | `tag`         | Text          | Categoría visual corta, ej. "Interiorismo" |
   | `description` | Textarea      | Descripción corta |
   | `image`       | Asset (imagen) | La foto del proyecto |

4. Guardá el bloque.

---

## 3. Crear la carpeta de proyectos

1. En **Content**, creá una carpeta llamada `proyectos`.
2. Adentro de esa carpeta, creá una historia ("Story") por cada proyecto,
   usando el tipo de contenido `proyecto` que creaste. Completá los campos
   y las fotos arrastrándolas directamente al campo `image`.
3. Para agregar un proyecto nuevo en el futuro: **Content → proyectos → "+ New" → elegís el tipo "proyecto"**, completás y le das a **Publish**. Así de simple — esto es lo que vos o cualquier otra persona sin conocimientos técnicos va a hacer de ahora en adelante.

---

## 4. Obtener el token de acceso

1. En Storyblok: **Settings → Access Tokens**.
2. Copiá el token que dice **"Public"** (o "Preview" si querés ver también borradores).

---

## 5. Conectar el token al proyecto

### En tu computadora (para probar en local)
1. Copiá el archivo `.env.local.example` y renombralo a `.env.local`.
2. Pegá tu token:
   ```
   STORYBLOK_TOKEN=tu_token_aca
   ```
3. Reiniciá el servidor (`npm run dev`) — ahora el portafolio va a traer los
   proyectos desde Storyblok en vez de `lib/projects.js`.

### En Vercel (para el sitio publicado)
1. En tu proyecto de Vercel: **Settings → Environment Variables**.
2. Agregá:
   - Name: `STORYBLOK_TOKEN`
   - Value: tu token
   - Environment: Production, Preview y Development (marcá las tres)
3. Guardá y hacé un **Redeploy** (Vercel → Deployments → los tres puntos → Redeploy) para que tome la variable nueva.

---

## 6. Publicar cambios sin tocar código

A partir de acá, el flujo del día a día es:

1. Entrás a tu espacio de Storyblok.
2. Agregás o editás un proyecto (arrastrando la foto, escribiendo el texto).
3. Clic en **Publish**.
4. El sitio se actualiza solo la próxima vez que alguien lo visite (Next.js
   vuelve a pedir los datos automáticamente). Si querés que se actualice al
   instante, seguí el paso opcional de abajo.

---

## 7. (Opcional, más avanzado) Actualización instantánea con Webhooks

Por defecto Next.js puede tardar un rato en reflejar cambios de contenido.
Para que se actualice al instante apenas publicás algo en Storyblok:

1. En Storyblok: **Settings → Webhooks → Add Webhook**.
2. URL: la de un endpoint de "revalidación" de Next.js (esto requiere agregar
   una pequeña ruta de API al proyecto — si llegás a este punto y te interesa,
   pedime que te la agregue).

Este paso es un extra — no es necesario para que Storyblok funcione, solo
mejora la velocidad de actualización.

---

## 8. (Opcional, más avanzado) Edición visual "en vivo" (Visual Editor Bridge)

Storyblok permite editar y ver los cambios en tiempo real, con un iframe de tu
sitio al lado del editor — la experiencia más parecida a "arrastrar
componentes" que mencionaste al principio. Esto requiere instalar
`@storyblok/react` y envolver los componentes con su sistema de "bridge".
No es necesario para tener el sitio funcionando con Storyblok, pero si te
interesa esa experiencia más visual, decime y te preparo esa segunda etapa.

---

## Resumen del flujo completo

```
Vos escribís contenido en Storyblok (arrastrando fotos, texto)
        ↓
Le das "Publish"
        ↓
Tu sitio en Vercel pide los datos actualizados a Storyblok
        ↓
Los visitantes ven el proyecto nuevo, sin que nadie haya tocado código
```
