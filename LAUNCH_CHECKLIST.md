# Checklist Pre-Lanzamiento (Cloudflare Pages)

## Móvil y Diseño
- [ ] Probar vista móvil en 375px (sin scroll horizontal ni textos cortados).
- [ ] Validar el Hero sin hacer scroll (título principal y botón de WhatsApp visibles al abrir).
- [ ] Revisar carga de imágenes y SVGs (sin fotos rotas, con `aspect-ratio` fijo y `loading="lazy"`).

## Conversión y Enlaces
- [ ] Probar todos los botones de WhatsApp desde el celular (verificar mensaje prellenado por producto/servicio).
- [ ] Verificar el mapa de Google Maps y el crédito del Footer (enlace a mi WhatsApp o portafolio).

## Despliegue en Cloudflare Pages
- [ ] Subir el proyecto a GitHub (rama `main`).
- [ ] Configurar Build en Cloudflare Pages (`npm run build` y directorio de salida `dist` para Vite; o sin build command y salida `/` si es HTML puro).
- [ ] Elegir un subdominio limpio (ej. `nombre-negocio.pages.dev`) o conectar el dominio propio del cliente.

## Prueba final antes de entregar
- [ ] Probar la tarjeta OpenGraph enviando el link por WhatsApp (confirmar foto, título y descripción).
- [ ] Medir velocidad de carga real usando datos móviles (4G).
