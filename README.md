# Anatomía Solar — Landing Page (Futura Biotech)

Landing page de alta conversión para la guía visual digital **Anatomía Solar** (30 páginas en PDF + Bono interactivo 3D) de **Bioq. Dr. Martin White**, preparada para alojar en Git/GitHub y desplegar en **Vercel**.

## Qué incluye esta versión

- **Imágenes optimizadas como archivos estáticos** en `public/images/` (portada + 5 láminas reales extraídas del HTML original, sin base64 pesado) y visuales editoriales en `src/assets/images/`.
- **Botones titilantes de WhatsApp** con pulso luminoso, destello animado y punto indicador en vivo (`prefers-reduced-motion` soportado para accesibilidad).
- **Vista previa interactiva (Lightbox)** con navegación por teclado (`←`, `→`, `Escape`) para ampliar la portada y las 5 láminas reales.
- **Índice filtrable de los 13 capítulos** por categoría (`Estructura interna`, `Atmósfera`, `Actividad magnética`, `Síntesis`).
- **Sección de Bono 3D, Autor, Preguntas Frecuentes en acordeón** y botón flotante de WhatsApp.
- **Configuración lista para Vercel** (`vercel.json` con preset Vite, reescritura SPA y caché de imágenes/assets).

## Desarrollo local

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Subir a Git y desplegar en Vercel

1. **Inicializar Git y subir a tu repositorio:**

```bash
git init
git add .
git commit -m "Landing Anatomía Solar lista para Vercel"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

> El archivo `.gitignore` ya excluye `node_modules/`, `dist/`, `.vercel/`, archivos `.env` y el adjunto crudo `public/assets/aistudio/` para mantener tu repositorio liviano.

2. **Publicar en Vercel:**

- Ingresá a [vercel.com](https://vercel.com) y hacé clic en **Add New → Project**.
- Importá tu repositorio de GitHub.
- Vercel detectará automáticamente **Vite** gracias a `vercel.json`:
  - **Build Command:** `npm run build`
  - **Output Directory:** `dist`
- Hacé clic en **Deploy**. No requiere variables de entorno.

## Personalización rápida

Todo el texto, el número de WhatsApp (`+54 3772636749`), los mensajes automáticos, las láminas, los 13 capítulos y las preguntas frecuentes están centralizados en:

```
src/data/bookData.ts
```
