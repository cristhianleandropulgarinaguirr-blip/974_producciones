# 974 Producciones — Sitio web

Sitio web de 974 Producciones hecho con **React + Vite + Tailwind**. Es un sitio
estático: no necesita servidor ni base de datos.

## Estructura (dónde está cada cosa)

```
public/                 ← fotos, videos, logo, favicon (se sirven tal cual)
src/
  config/
    imagenes.ts         ← QUÉ FOTO VA EN CADA LUGAR (aquí se cambian las fotos)
    sitio.ts            ← WhatsApp, redes sociales y envío del formulario
  pages/                ← las 5 páginas (Inicio, Quiénes somos, Servicios, Galería, Contacto)
  components/           ← piezas reutilizables (menú, pie de página, secciones…)
  App.tsx               ← define qué página se muestra en cada dirección
  index.css             ← estilos globales
index.html              ← título, descripción (SEO) y fuentes
vercel.json             ← regla para que /contacto, /galeria… funcionen al recargar
```

## Comandos

```bash
npm install      # una sola vez: descarga las librerías
npm run dev      # trabajar en tu computador (http://localhost:5173)
npm run build    # revisa errores y crea la versión final en /dist
npm run preview  # ver esa versión final en tu computador
```

## Cambiar una foto

1. Copia la foto nueva a la carpeta `public/`.
2. En `src/config/imagenes.ts` cambia el nombre del archivo de esa línea.
3. Prueba con `npm run dev`, y luego sube los cambios (ver abajo).

## Cambiar WhatsApp o redes sociales

Todo está en `src/config/sitio.ts`. El número de WhatsApp está en **un solo lugar**.

## Formulario de cotización

- Con `FORM_ENDPOINT = ''` (como está ahora), el formulario envía la cotización por WhatsApp.
- Para que además llegue por **correo**: crea una cuenta gratis en https://formspree.io,
  crea un formulario con tu correo, copia el enlace que te dan (`https://formspree.io/f/xxxx`)
  y pégalo en `FORM_ENDPOINT` dentro de `src/config/sitio.ts`.

## Subir a internet (Vercel, gratis)

1. Sube el proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Sitio 974 Producciones"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/974-producciones.git
   git push -u origin main
   ```
2. En https://vercel.com entra con GitHub → **Add New → Project** → elige el repositorio → **Deploy**.
   (Vercel detecta Vite solo: build `npm run build`, salida `dist`.)
3. Cada vez que hagas `git push`, Vercel publica los cambios automáticamente.

## Después de cada cambio

1. `npm run dev` → revisar que se ve bien.
2. `npm run build` → no debe mostrar errores.
3. `git add .` → `git commit -m "qué cambiaste"` → `git push`.
4. Esperar ~1 minuto a que Vercel publique y probar el enlace en el celular.
