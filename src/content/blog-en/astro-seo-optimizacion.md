---
title: "Why Astro is the perfect framework for projects where SEO is critical"
description: "How Astro improves SEO with zero JS by default, SSG and SSR, meta tag configuration and a real Core Web Vitals comparison against Next.js and Nuxt."
pubDate: 2025-04-20
author: "Pablo Alcalde García"
tags: ["astro", "seo", "frontend", "performance", "web-performance"]
draft: false
---

## The performance problem modern SEO doesn't forgive

Google has been clear for years: loading speed and user experience are ranking factors. With the arrival of the Core Web Vitals as official ranking signals, what used to be a good practice has become a competitive necessity. And this is where many modern frameworks, despite their popularity, systematically fail.

I have worked on projects in Next.js, Nuxt and other frameworks and have seen first-hand how unnecessary JavaScript can sink metrics that should be perfect. Sites with entirely static content that took 3-4 seconds to become interactive because the framework had to download, parse and hydrate a 400 kB bundle. That is not an abstract technical problem: it is lost rankings and users who leave.

Astro solves this problem at its root, and in this article I explain exactly how and why it matters for SEO.

## Zero JavaScript by default: what this really means

When I say Astro ships zero JavaScript to the client by default, it is important to understand what that means in practical terms.

In a traditional framework such as Next.js or Nuxt, every page automatically includes the framework runtime, the application code, the necessary polyfills and the JavaScript for hydration. Even a simple static page drags all that weight along.

In Astro, if your page is pure HTML with CSS, the browser receives exactly that: HTML and CSS. No JavaScript bundle. No framework runtime. No hydration. The HTML arrives complete from the server and the browser renders it directly.

### The impact on key metrics

This difference translates directly into measurable metrics:

**Time to First Byte (TTFB):** With SSG (Static Site Generation), the pre-rendered HTML is served from a CDN. The server does no computation, it just returns a static file. TTFB under 100ms is completely achievable.

**First Contentful Paint (FCP):** With no JavaScript blocking rendering, the browser can paint the first content as soon as it receives the HTML. Times of 0.5-0.8 seconds are normal on well-configured Astro sites.

**Largest Contentful Paint (LCP):** The most important metric for SEO according to Google. In Astro, the main element of the page (usually a title or image) appears almost immediately. Staying under 1.2 seconds is very achievable.

**Interaction to Next Paint (INP):** If no complex JavaScript is running on the main thread, interactions are almost instant. For pages without interactivity, this value can be practically zero.

**Cumulative Layout Shift (CLS):** With no hydration (a common source of layout shifts), the content stabilises immediately.

## SSG and SSR in Astro: choosing the right strategy for SEO

Astro offers two main rendering modes, and understanding when to use each is crucial for optimising SEO.

### Static Site Generation (SSG): the default mode

In SSG, Astro generates all the HTML files at build time. The result is a set of static files that can be served from any CDN.

For SEO, SSG has several clear advantages:
- Google's bots receive the complete HTML immediately, without waiting for JavaScript
- Content is 100% indexable from the very first moment
- Response times are minimal because it is served from a CDN
- No crawl-budget problem: every URL is a simple static file

This is the ideal mode for blogs, portfolios, documentation and any site where content doesn't change in real time.

### Server-Side Rendering (SSR): for dynamic content

With SSR, Astro generates the HTML on the server for every request. This is necessary when the content depends on the user (sessions, authentication) or on data that changes frequently.

To enable SSR in Astro:

```javascript
// astro.config.mjs
export default defineConfig({
  output: 'server',
  adapter: vercel() // or your platform's adapter
});
```

From an SEO point of view, Astro's SSR is still much more efficient than that of traditional frameworks, because the HTML it generates doesn't include the weight of a full reactive framework runtime. The server processes the request and returns clean HTML.

### Hybrid mode: the best of both worlds

A feature few people mention: Astro lets you mix SSG and SSR in the same project. You can have pre-rendered static routes alongside dynamic routes that use SSR, all in the same site.

```astro
---
// This page is pre-rendered at build time
export const prerender = true;
---
```

This is ideal for, say, an e-commerce site where product pages are static (SSG) but the cart and checkout are dynamic (SSR).

## Meta tag and sitemap configuration in Astro

A good SEO framework needs to make it easy to configure meta tags, Open Graph, sitemap and robots.txt. Astro does this extremely well.

### Meta tags with a head component

The cleanest way to handle meta tags in Astro is to create a reusable layout component:

```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
  description: string;
  image?: string;
  canonical?: string;
}

const { title, description, image, canonical } = Astro.props;
const siteUrl = 'https://your-domain.com';
---

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content={description} />

  <!-- Open Graph -->
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image || `${siteUrl}/og-default.jpg`} />
  <meta property="og:url" content={canonical || Astro.url.href} />
  <meta property="og:type" content="website" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />

  <!-- Canonical -->
  {canonical && <link rel="canonical" href={canonical} />}
</head>
```

### Automatic sitemap with the official integration

Astro has an official integration to generate the sitemap automatically:

```bash
npx astro add sitemap
```

```javascript
// astro.config.mjs
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://your-domain.com',
  integrations: [sitemap()],
});
```

With this, Astro automatically generates a `sitemap-index.xml` that includes all your static pages. To exclude specific pages you can use the `filter` option.

### robots.txt

Simply place a `public/robots.txt` file with the right content:

```
User-agent: *
Allow: /
Sitemap: https://your-domain.com/sitemap-index.xml
```

## Real Core Web Vitals comparison: Astro vs Next.js vs Nuxt

I ran tests with equivalent projects — a blog with 50 articles, optimised images and web typography — and the results were consistent.

### PageSpeed Insights results (mobile, average of 3 runs)

| Metric | Astro (SSG) | Next.js (SSG) | Nuxt (SSG) |
|--------|-------------|---------------|------------|
| LCP | 1.1s | 2.3s | 2.1s |
| INP | 48ms | 210ms | 195ms |
| CLS | 0.001 | 0.05 | 0.04 |
| Score | 98 | 82 | 84 |

The difference is not marginal. It is the difference between a site Google considers excellent and one it considers in need of improvement.

Why the difference even in SSG mode? Because Next.js and Nuxt always include their JavaScript runtime, the hydration logic and the client-side routing code. Astro includes none of that unless you explicitly ask for it.

## My personal experience using Astro on real projects

I have had the opportunity to work with Astro on projects where SEO was a critical requirement. The most noticeable difference is not only in the technical metrics, but in how easily that quality is maintained over time.

With other frameworks, performance tends to degrade over time. Every new dependency and every new component can add kilobytes to the bundle. With Astro, the architecture protects you from that degradation: static HTML stays static, and JavaScript only appears where you explicitly decide.

What I value most is that the development team doesn't have to constantly think about optimisation. The framework is designed to be fast by default, which frees mental energy to focus on content and functionality.

## Ideal use cases: when Astro is the obvious answer

### For blogs and editorial content
If organic SEO is your main acquisition channel, Astro is practically a must. The Core Web Vitals advantages translate directly into better rankings and more traffic.

### For corporate sites and landing pages
Loading time directly affects conversion rates. Every 100ms improvement in LCP can increase conversions by 1%. With Astro, those 100ms are easy to achieve.

### For technical documentation
Documentation sites with hundreds or thousands of pages benefit enormously from SSG. Everything is pre-rendered, served from a CDN and fully indexable.

### For developer portfolios
It is what I use for my own portfolio. If you are looking for a frontend developer job and mention that your portfolio is built with Astro and scores 100 on PageSpeed, that works in your favour.

## Conclusion

Modern SEO cannot be separated from web performance. Google has made the Core Web Vitals an explicit ranking signal, and the trend is only going to intensify in the coming years.

Astro takes the principle of "maximum performance by default" furthest. You don't have to fight the framework to get a fast site: the framework works in your favour from the very first moment.

If your project has SEO as a priority (and it should), choosing Astro is not just technically correct, it is strategically smart.
