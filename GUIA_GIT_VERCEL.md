# Guía: Subir el proyecto a GitHub y publicarlo en Vercel

Esta guía asume que no tenés experiencia previa con Git. Vamos paso a paso.

---

## Parte 1 — Preparar tu computadora

### 1.1. Instalar Git
- Windows: descargá desde https://git-scm.com/download/win e instalá con las opciones por defecto.
- Mac: abrí la Terminal y escribí `git --version` — si no lo tenés, te va a ofrecer instalarlo.

### 1.2. Instalar Node.js
Descargá la versión **LTS** desde https://nodejs.org e instalala con las opciones por defecto.
Verificá que quedó instalado:
```bash
node -v
npm -v
```

### 1.3. Crear una cuenta en GitHub
Andá a https://github.com y creá una cuenta gratuita (si ya tenés una, usá esa).

---

## Parte 2 — Crear el repositorio en GitHub

1. Entrá a https://github.com/new
2. Nombre del repositorio: `estudio-arq` (o el que prefieras)
3. Dejalo en **Private** si no querés que se vea públicamente el código (no afecta que el sitio final sea público)
4. **No marques** ninguna casilla de "Add README" (ya tenemos uno) ni ".gitignore" (ya tenemos uno)
5. Clic en **Create repository**
6. GitHub te va a mostrar una URL parecida a: `https://github.com/tu-usuario/estudio-arq.git` — copiala, la vas a necesitar en el paso siguiente.

---

## Parte 3 — Subir el código desde tu computadora

Abrí una terminal (o consola/cmd) **dentro de la carpeta del proyecto** (`estudio-arq`) y ejecutá, uno por uno:

```bash
# 1. Inicializar Git en la carpeta
git init

# 2. Configurar tu nombre y email (solo la primera vez que usás Git en esta compu)
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"

# 3. Agregar todos los archivos al "área de preparación"
git add .

# 4. Crear el primer "commit" (una foto del estado actual del código)
git commit -m "Primera version del sitio - migracion a Next.js"

# 5. Renombrar la rama principal (buena práctica actual)
git branch -M main

# 6. Conectar tu carpeta con el repositorio de GitHub que creaste
git remote add origin https://github.com/TU-USUARIO/estudio-arq.git

# 7. Subir el código
git push -u origin main
```

Te va a pedir iniciar sesión en GitHub (usuario y una "contraseña de aplicación"
o token — GitHub te guía en pantalla la primera vez). Una vez logueado, el
código queda subido.

### Cómo subir cambios más adelante
Cada vez que modifiques algo (por ejemplo, agregar un proyecto en `lib/projects.js`),
repetís solo estos 3 pasos:

```bash
git add .
git commit -m "Agrego proyecto: Casa del Bosque"
git push
```

---

## Parte 4 — Publicar en Vercel (gratis)

1. Andá a https://vercel.com y creá una cuenta usando **"Continue with GitHub"**
   (así quedan conectados automáticamente).
2. Una vez adentro, clic en **"Add New..." → "Project"**.
3. Vercel te va a mostrar la lista de tus repositorios de GitHub — buscá `estudio-arq`
   y clic en **Import**.
4. Vercel detecta automáticamente que es un proyecto Next.js — no hace falta
   tocar ninguna configuración.
5. Si más adelante conectás Storyblok, en este paso (o después, en
   Settings → Environment Variables) agregás la variable `STORYBLOK_TOKEN` con tu token.
6. Clic en **Deploy**. En 1-2 minutos tenés el sitio publicado en una URL como
   `estudio-arq.vercel.app`.

### Actualizaciones automáticas
A partir de ahora, **cada vez que hagas `git push`**, Vercel va a detectar el
cambio y va a volver a publicar el sitio automáticamente, sin que tengas que
hacer nada más. Podés ver el progreso de cada publicación en el dashboard de Vercel.

### Dominio propio (opcional)
En Vercel: **Settings → Domains → Add** — ahí podés conectar un dominio que
hayas comprado en cualquier proveedor (Namecheap, GoDaddy, etc.), siguiendo las
instrucciones de DNS que te muestra Vercel.

---

## Activar el formulario de contacto (Formspree, gratis)

1. Andá a https://formspree.io y creá una cuenta gratis.
2. Creá un nuevo formulario, te va a dar una URL tipo `https://formspree.io/f/xxxxxxx`.
3. Abrí `components/Contact.jsx` y reemplazá `TU_FORM_ID` por tu ID real.
4. Borrá el párrafo de aviso (`<p className="form-note">...`) ya que ahora sí está conectado.
5. `git add . && git commit -m "Activo formulario de contacto" && git push`.

Con el plan gratis de Formspree alcanza perfectamente para un formulario de contacto de portafolio.
