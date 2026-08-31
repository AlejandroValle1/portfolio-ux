import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const ROUTES_METADATA = {
  '/': {
    title: 'Alejandro Valle | UX/UI Designer',
    description: 'Diseñador UX/UI especializado en experiencias digitales claras, inclusivas y funcionales. Mirá mis proyectos.',
    image: 'https://ale-valle-ux.vercel.app/og-preview.webp',
    url: 'https://ale-valle-ux.vercel.app/',
  },
  '/smartock': {
    title: 'Smartock — Caso de Estudio UX/UI | Alejandro Valle',
    description: 'Plataforma de gestión de inventario inteligente en tiempo real. Rediseño UX/UI de arquitectura de información y jerarquía visual.',
    image: 'https://ale-valle-ux.vercel.app/Mockup-home-smartock.webp',
    url: 'https://ale-valle-ux.vercel.app/smartock',
  },
  '/separa': {
    title: 'SE-PA-RÁ — Caso de Estudio App Mobile | Alejandro Valle',
    description: 'Diseño de aplicación móvil que convierte el reciclaje urbano en un hábito mediante arquitectura de información e incentivos.',
    image: 'https://ale-valle-ux.vercel.app/Mockup-home-separa.webp',
    url: 'https://ale-valle-ux.vercel.app/separa',
  },
  '/tienda-tecno': {
    title: 'Tienda Tecno — Caso de Estudio E-commerce | Alejandro Valle',
    description: 'E-commerce de hardware diseñado para 3 perfiles de usuario distintos. Del wireframe al prototipo final.',
    image: 'https://ale-valle-ux.vercel.app/Mockup-home-tienda_tecno.webp',
    url: 'https://ale-valle-ux.vercel.app/tienda-tecno',
  },
  '/azafran': {
    title: 'Azafrán Mendoza — Caso de Estudio Gastronomía Michelin | Alejandro Valle',
    description: 'Rediseño de la experiencia digital y sistema de reservas nativo para un restaurante estrella Michelin.',
    image: 'https://ale-valle-ux.vercel.app/Mockup-home-azafran.webp',
    url: 'https://ale-valle-ux.vercel.app/azafran',
  },
};

async function prerender() {
  const templatePath = path.resolve(root, 'dist/index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Make sure client build ran first.');
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverEntryPath = path.resolve(root, 'dist/server/entry-server.js');
  
  const { render } = await import(`file://${serverEntryPath}`);

  const routesToPrerender = Object.keys(ROUTES_METADATA);

  for (const url of routesToPrerender) {
    const { html: appHtml } = render(url);
    const meta = ROUTES_METADATA[url];

    const cleanedAppHtml = appHtml
      .replace(/style="([^"]*?)opacity:\s*0(?![.0-9])(;?)/g, 'style="$1opacity:1$2');

    let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${cleanedAppHtml}</div>`);

    if (meta) {
      pageHtml = pageHtml
        .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
        .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${meta.description}" />`)
        .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${meta.title}" />`)
        .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${meta.description}" />`)
        .replace(/<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${meta.image}" />`)
        .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${meta.url}" />`)
        .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${meta.title}" />`)
        .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${meta.description}" />`)
        .replace(/<meta name="twitter:image" content=".*?" \/>/, `<meta name="twitter:image" content="${meta.image}" />`);
    }

    const filePath = url === '/' 
      ? path.resolve(root, 'dist/index.html') 
      : path.resolve(root, 'dist', url.slice(1), 'index.html');

    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(filePath, pageHtml);
    console.log(`[Prerender] Generated: ${url} -> ${filePath}`);
  }

  // Remove server bundle directory after prerendering
  fs.rmSync(path.resolve(root, 'dist/server'), { recursive: true, force: true });
  console.log('[Prerender] SSG Build complete successfully!');
}

prerender().catch((err) => {
  console.error('[Prerender] Error:', err);
  process.exit(1);
});
