# Coherencia Pro — Suite Clínica PWA (Versión Plana Corregida para GitHub Web y Cloudflare Pages)

Todos los **15 archivos** están ubicados directamente en **una sola carpeta plana (CERO subcarpetas)** para que al subirlos desde el botón **"Add file → Upload files → choose your files"** de GitHub con `Ctrl + A`, se suban el 100 % de los estilos CSS, scripts JS e iconos sin que falte ninguno.

## Archivos en Raíz (15 archivos)
- `index.html` — Aplicación principal responsiva con blindaje visual
- `styles.css` — Diseño Glassmorphism + botón para agrandar texto a 3 niveles
- `data.js` — Base clínica completa (26 tarjetas, 14 didácticas, 6 guías, 4 fichas, 6 modelos, glosario)
- `app.js` — Motor interactivo, filtros, temporizador de 50 min y creador de tarjetas límbicas
- `manifest.webmanifest` — Manifiesto PWA instalable
- `sw.js` — Service Worker Offline-First (`v2.1.0`)
- `_headers` y `_redirects` — Configuración limpia sin error de bucle en Cloudflare Pages
- `wrangler.toml` — Configuración raíz para Cloudflare Pages
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png` — Iconos PWA

## Cómo Subirlo a tu Repositorio de GitHub en 30 Segundos
1. Descomprime el archivo `terapia-coherente-pwa-CORREGIDO.zip`.
2. Ve a tu repositorio en GitHub (`alexwrlo-dot/TERAPIA-COHERENTE`) → **Add file** → **Upload files**.
3. Pulsa **choose your files**, entra en la carpeta descomprimida, presiona **`Ctrl + A`** (verás los **15 archivos** seleccionados) y pulsa **Abrir**.
4. Haz clic en **Commit changes**.
5. Cloudflare Pages publicará automáticamente los 15 archivos sin advertencias. Al abrir tu URL (`terapia-coherente.pages.dev`), presiona `Ctrl + F5` una vez para ver la aplicación completa con diseño Glassmorphism.
