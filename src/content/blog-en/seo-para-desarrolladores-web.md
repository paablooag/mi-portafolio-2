---
title: "SEO for web developers: what every dev should know"
description: "An SEO guide for developers: how rendering affects rankings, lazy loading, structured data with JSON-LD, dynamic sitemaps and meta tags in Astro and Nuxt."
pubDate: 2025-07-08
author: "Pablo Alcalde García"
tags: ["seo", "developers", "frontend", "web-performance"]
draft: false
---

## Why SEO is a developer's responsibility

There is a widespread misconception that places SEO exclusively within marketing or content. In reality, many of the technical decisions a web developer makes have a direct and sometimes enormous impact on a site's rankings.

How the application is rendered, how meta tags are generated, whether the sitemap updates automatically, how fast the server responds, whether images load with the right optimisations, or how structured data is implemented: all of this is the developer's territory.

A developer who understands SEO has a real competitive advantage. They can build applications that are ready for search from the first commit, instead of having to fix costly technical SEO problems months after launch.

## Rendering: the factor that confuses devs most

One of the topics where the development community makes the most SEO mistakes is rendering. The way a web application renders its content has a critical impact on how Google can read and index it.

### CSR (Client-Side Rendering) and its impact on SEO

In a SPA (Single Page Application) with client-side rendering (React, Vue, Angular without SSR), the server sends a practically empty HTML with a JavaScript file that, when executed in the browser, generates the content dynamically.

The problem: when Googlebot visits the page, it receives that empty HTML. Although Google can render JavaScript, it does so in a second wave of indexing that can take days or weeks. The content of pure-CSR SPAs suffers indexing delays and can rank worse than equivalent static content.

**Symptoms of CSR indexing problems:**

- Search Console shows URLs such as "Discovered, currently not indexed"
- A `site:yourdomain.com` search returns few URLs
- Google's cache shows empty pages or partial content

### SSR (Server-Side Rendering): the most robust solution for SEO

With SSR, the server generates the complete HTML of each page before sending it to the browser. When Googlebot visits the URL, it receives the HTML directly with all the readable content. There is no waiting for JavaScript.

Frameworks that make SSR easy:
- **Next.js** (React): `getServerSideProps` for per-request SSR, `getStaticProps` for static pre-rendering
- **Nuxt** (Vue): universal mode with automatic SSR
- **Astro**: generates static HTML by default with optional partial hydration
- **SvelteKit**: native SSR with flexibility to choose the rendering mode per route

### SSG (Static Site Generation): the ideal option for most content sites

SSG pre-renders all pages at build time and serves them as static HTML. It is the option with the best performance and SEO compatibility for blogs, portfolios, documentation and content sites that don't change with every request.

**Advantages of SSG for SEO:**
- Complete HTML available immediately to Googlebot
- Ultra-fast TTFB (static files served from a CDN)
- No dependency on JavaScript to display content
- Easy to implement automatic sitemaps

**When SSG is not enough:** pages with highly dynamic content that changes in real time (live prices, inventory, personalised social feeds).

### ISR (Incremental Static Regeneration)

ISR, popularised by Next.js, combines the best of SSG and SSR: pages are statically pre-rendered but can be regenerated in the background at intervals (or on demand) without a full rebuild. It is ideal for content-heavy sites that are updated periodically.

## Lazy loading: when to use it and when not to

Lazy loading defers loading images and other resources until they are about to enter the user's viewport. It is a performance optimisation technique, but if applied badly it can hurt SEO.

**When to use lazy loading:**

```html
<!-- Below-the-fold images: correct -->
<img src="photo.jpg" alt="description" loading="lazy" width="800" height="500">
```

**When NOT to use lazy loading:**

The most common mistake is applying lazy loading to the hero image or the LCP element. If the main image on the page is lazy-loaded, LCP suffers because the browser waits until the user is about to see it before starting to download it. For above-the-fold images, the correct attribute is `fetchpriority="high"`:

```html
<!-- Hero / LCP image: NO lazy loading -->
<img src="hero.webp" alt="main image" fetchpriority="high" width="1200" height="600">
```

General rule: apply `loading="lazy"` to everything, then specifically exclude the critical images of the initial viewport.

## Preload and prefetch: proactive resource optimisation

### Preload

The `rel="preload"` attribute on a `<link>` tag tells the browser to download that resource with high priority, even before it is discovered in the CSS or HTML:

```html
<!-- Preload the main font -->
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>

<!-- Preload the LCP image -->
<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">
```

Use preload only for critical resources of the first render. Overusing it counteracts its benefits by saturating the initial bandwidth.

### Prefetch

`rel="prefetch"` tells the browser to download a resource with low priority because it will probably be needed on the next navigation:

```html
<!-- Prefetch the next article the user may visit -->
<link rel="prefetch" href="/blog/next-article">
```

Modern frameworks such as Next.js and Astro implement prefetch automatically for links visible in the viewport.

## Structured data with JSON-LD

Structured data is fundamental for rich snippets and for Google to understand the type of content on each page. As a developer, the most efficient approach is to implement it dynamically from the content data.

### Implementation in Astro

```astro
---
const { title, description, pubDate, author } = Astro.props;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": title,
  "description": description,
  "author": {
    "@type": "Person",
    "name": author
  },
  "datePublished": pubDate.toISOString(),
  "dateModified": pubDate.toISOString()
};
---

<script type="application/ld+json" set:html={JSON.stringify(articleSchema)} />
```

### Implementation in Nuxt

```vue
<script setup>
useSchemaOrg([
  defineArticle({
    headline: title,
    description: description,
    datePublished: pubDate,
    author: [{ name: 'Pablo Alcalde García' }]
  })
])
</script>
```

Nuxt Schema.org (through `nuxt-schema-org`) greatly simplifies the implementation and ensures the data is correctly linked together.

## Sitemap generation

The sitemap should be generated automatically from the site's real content so that it never goes out of date.

### Sitemap in Astro

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yourdomain.com',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    })
  ]
});
```

The official `@astrojs/sitemap` integration generates the sitemap automatically on every build.

### Sitemap in Next.js

```javascript
// next-sitemap.config.js
module.exports = {
  siteUrl: 'https://yourdomain.com',
  generateRobotsTxt: true,
  exclude: ['/admin', '/private'],
  changefreq: 'weekly',
  priority: 0.7,
}
```

## robots.txt: basic configuration

The `robots.txt` file must be accessible at the root of the domain and configured so it doesn't block resources needed for rendering.

In Astro, you can create the file in `/public/robots.txt`. In Next.js, from version 13.3 onwards you can define it in `/app/robots.ts`:

```typescript
// app/robots.ts (Next.js 13+)
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: 'https://yourdomain.com/sitemap.xml',
  }
}
```

## Dynamic meta tags

Each page's meta tags should be generated dynamically from its content. Never leave all pages with the same generic meta tags.

### Meta tags in Astro

```astro
---
// src/layouts/Layout.astro
const { title, description, image } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---

<head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalURL} />

  <!-- Open Graph -->
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:url" content={canonicalURL} />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
</head>
```

## Why Astro and Nuxt are especially good for SEO

**Astro** is the framework with the best SEO by default in the JavaScript ecosystem in 2025. By default it generates pure static HTML with no JavaScript on the client (zero JS by default). Performance is exceptional and the islands architecture lets you add interactivity only where it is needed. The content collections integration, the automatic sitemap and the `<Image>` component with automatic optimisation make the SEO setup very simple.

**Nuxt** (Vue) stands out for its fully configurable SSR/SSG/ISR support per route, its `@nuxtjs/seo` module that centralises all SEO configuration and its mature ecosystem. `nuxt-schema-org`, `nuxt-og-image` and `nuxt-robots` are first-rate modules that eliminate most of the manual work.

As a developer, choosing the right framework for the type of project can make an enormous difference in SEO optimisation effort. For content sites, Astro is today the best option. For more dynamic applications with SSR needs, Next.js or Nuxt are solid choices with excellent SEO support.
