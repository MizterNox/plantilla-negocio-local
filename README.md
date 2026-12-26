# Plantilla Reutilizable para Negocios Locales

Landing Page comercial y modular construida con **React + Vite + Tailwind CSS v4**, configurada con **Brava Café & Bistro** (estética *Editorial Espresso & Terracota*) como demo base.

## Estructura Modular

```text
plantilla-negocio-local/
├── LAUNCH_CHECKLIST.md         # Checklist pre-lanzamiento para Cloudflare Pages
├── index.html                  # SEO, Google Fonts y etiquetas OpenGraph comentadas
├── public/img/                 # Imágenes optimizadas del cliente en formato .webp
└── src/
    ├── config/siteData.json    # Todo el contenido del negocio (datos, catálogo, reseñas)
    ├── styles/theme.css        # Variables CSS semánticas conectadas a Tailwind CSS
    ├── utils/whatsapp.js       # Helper getWhatsAppLink(phone, text)
    └── components/             # Componentes agnósticos (cero colores hex, cero emojis)
```

## Cómo adaptar a un nuevo cliente en 4 pasos
1. **Imágenes:** Guarda las fotos `.webp` del cliente en `public/img/` (o usa URLs optimizadas).
2. **Contenido:** Edita únicamente `src/config/siteData.json` (nombre, WhatsApp, catálogo, horarios, mapa, reseñas y crédito del footer).
3. **Paleta y tipografía:** Cambia las variables en `src/styles/theme.css` (`--color-bg`, `--color-surface`, `--color-border`, `--color-dark`, `--color-muted`, `--color-accent`, `--color-accent-hover`, `--color-badge`, `--font-display`, `--font-body`).
4. **SEO / OpenGraph:** Actualiza las etiquetas comentadas en `index.html` y revisa `LAUNCH_CHECKLIST.md` antes de publicar.

## Desarrollo Local (Node.js)

```bash
npm install
npm run dev
```

## Build y Despliegue (Cloudflare Pages)

```bash
npm run build
npm run preview
```

- **Build command:** `npm run build`
- **Build output directory:** `dist`
