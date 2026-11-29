import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://pabloalcalde.dev').replace(/\/$/, '');
  
  // Obtener todos los posts del blog
  const blogPosts = await getCollection('blog', ({ data }) => {
    return data.draft !== true;
  });

  // Solo se declara alternativa en inglés para artículos con traducción real
  const enPosts = await getCollection('blog-en', ({ data }) => data.draft !== true);
  const enSlugs = new Set(enPosts.map((p) => p.slug));

  // Generar XML para los posts con hreflang
  const postsXml = blogPosts.map((post) => {
    const lastmod = post.data.pubDate.toISOString();
    const slug = post.slug;
    const enLink = enSlugs.has(slug)
      ? `\n      <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/blog/${slug}" />`
      : '';

    return `
    <url>
      <loc>${baseUrl}/blog/${slug}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.8</priority>
      <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}/blog/${slug}" />${enLink}
      <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/blog/${slug}" />
    </url>`;
  }).join('');

  // Versiones en inglés (solo artículos traducidos)
  const enPostsXml = enPosts.map((post) => `
    <url>
      <loc>${baseUrl}/en/blog/${post.slug}</loc>
      <lastmod>${post.data.pubDate.toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.7</priority>
      <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}/blog/${post.slug}" />
      <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/blog/${post.slug}" />
      <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/blog/${post.slug}" />
    </url>`).join('');

  // Añadir la página principal del blog
  const blogIndexXml = `
    <url>
      <loc>${baseUrl}/blog</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.9</priority>
      <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}/blog" />
      <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en/blog" />
      <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/blog" />
    </url>`;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${blogIndexXml}
  ${postsXml}
  ${enPostsXml}
</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

