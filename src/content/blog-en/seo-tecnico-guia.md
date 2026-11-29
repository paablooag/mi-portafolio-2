---
title: "Technical SEO: a complete guide for web developers"
description: "A technical SEO guide for developers: Core Web Vitals, sitemap, robots.txt, canonical tags, structured data, HTTPS and mobile-first indexing explained in detail."
pubDate: 2025-03-08
author: "Pablo Alcalde García"
tags: ["seo", "technical-seo", "performance", "developers"]
draft: false
---

## What technical SEO is and why it falls to the developer

Technical SEO is the discipline that deals with the health of a website's infrastructure from the search engines' point of view. While on-page SEO focuses on content and off-page on external links, technical SEO ensures that Google can crawl, index and correctly understand the site.

And this is where the web developer plays a leading role. Many of the technical optimisations with the most impact on rankings are architecture, performance or server configuration decisions: things a content writer can never implement without technical support.

This guide covers the most important technical aspects every web developer should know and apply.

## Loading speed and web performance

Loading speed is one of the clearest ranking factors confirmed by Google. A slow site hurts the user experience, increases the bounce rate and can cost positions in search results.

**Key metrics to optimise:**

- **Time to First Byte (TTFB)**: time the server takes to respond with the first byte. It should be under 200ms.
- **First Contentful Paint (FCP)**: time until the first visible content renders.
- **Speed Index**: how quickly the page content is displayed visually.

**Optimisation techniques:**

- Use a CDN (Content Delivery Network) to serve assets from servers geographically close to the user
- Enable Gzip or Brotli compression on the server
- Implement HTTP caching with appropriate `Cache-Control` headers
- Minify CSS, JavaScript and HTML
- Reduce the number of HTTP requests
- Use HTTP/2 or HTTP/3 for request multiplexing

## Core Web Vitals

Core Web Vitals are a set of user-experience metrics defined by Google that have been part of its ranking algorithm since 2021. In 2025 they are still a confirmed factor.

### LCP (Largest Contentful Paint)

Measures the loading time of the largest content element visible in the viewport. It can be an image, a video or a block of text. The goal is for LCP to happen in under 2.5 seconds.

**How to improve it:**
- Preload the main image with `<link rel="preload">`
- Use modern formats (WebP, AVIF)
- Avoid render-blocking CSS or JavaScript
- Compress and resize images correctly

### INP (Interaction to Next Paint)

It replaced FID (First Input Delay) in 2024. It measures the page's responsiveness to user interactions (clicks, key presses). The goal is under 200ms.

**How to improve it:**
- Split JavaScript into smaller chunks
- Avoid long tasks on the main thread
- Use Web Workers for heavy work
- Optimise event handlers

### CLS (Cumulative Layout Shift)

Measures the page's visual stability: how much layout elements shift while it loads. It should be below 0.1.

**How to improve it:**
- Always set the dimensions of images and videos in the HTML (`width` and `height`)
- Avoid inserting dynamic content above existing content
- Reserve space for ads and embedded elements
- Use `font-display: optional` or `swap` to avoid FOUT/FOIT

## XML sitemap

The XML sitemap is a file that lists all the URLs on your site that you want Google to index. It acts as a guide for the crawler and is especially useful on large sites or those with complex architectures.

**Best practices:**

- Include only canonical URLs (no duplicates)
- Exclude pages with `noindex` or low priority
- Include the last modification date (`<lastmod>`)
- Split large sites into multiple sitemaps and use a sitemap index
- Submit the sitemap in Google Search Console
- Reference the sitemap from `robots.txt`: `Sitemap: https://yourdomain.com/sitemap.xml`

A correctly configured sitemap doesn't guarantee indexing, but it speeds up the discovery of new pages.

## robots.txt

The `robots.txt` file tells crawlers which parts of the site they can and cannot crawl. It lives at the root of the domain: `https://yourdomain.com/robots.txt`.

**Basic example:**

```
User-agent: *
Disallow: /admin/
Disallow: /checkout/
Disallow: /api/
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

**Frequent mistakes:**

- Blocking resources needed for rendering (CSS, application JS)
- Accidentally blocking the entire site in staging environments
- Confusing `Disallow` (blocks crawling) with `noindex` (blocks indexing). A resource blocked in robots.txt can still appear in the index if it has external links.

## Canonical tags

Canonical tags (`<link rel="canonical">`) solve the duplicate content problem by telling Google which is the "official" version of a URL when several exist that show the same or very similar content.

**Typical use cases:**

- Pages with URL parameters (`?color=red`, `?page=2`)
- HTTP and HTTPS versions of the same page
- URLs with and without a trailing slash (`/blog/` vs `/blog`)
- Paginated pages that share much of their content
- Syndicated content published on multiple domains

**Implementation:**

```html
<link rel="canonical" href="https://yourdomain.com/original-page/" />
```

The canonical must always point to the URL you want indexed. If you use a canonical to another page, make sure that page is also crawlable and doesn't itself have a canonical to another URL.

## Hreflang (multilingual sites)

If your site has content in several languages or for different geographic regions, the `hreflang` attribute tells Google which version of a page to show depending on the user's language or country.

**Example:**

```html
<link rel="alternate" hreflang="es" href="https://yourdomain.com/es/guia-seo/" />
<link rel="alternate" hreflang="en" href="https://yourdomain.com/en/seo-guide/" />
<link rel="alternate" hreflang="x-default" href="https://yourdomain.com/seo-guide/" />
```

The `x-default` value indicates the default page for users whose language has no specific version.

## Structured data

Structured data is code (usually JSON-LD) that describes the type of content on a page using the Schema.org vocabulary. It allows Google to understand the content better and show rich snippets in results.

**Basic implementation for an article:**

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Technical SEO: a complete guide for developers",
  "author": {
    "@type": "Person",
    "name": "Pablo Alcalde García"
  },
  "datePublished": "2025-03-08",
  "dateModified": "2025-03-08"
}
</script>
```

Use Google's Rich Results Test to verify your implementation is correct.

## Mobile-first indexing

Since 2023, Google uses the mobile version of all websites as the main reference for indexing and ranking. This means that if your mobile version has less content, fewer images or less structured data than the desktop one, those differences will negatively affect rankings.

**Mobile-first checklist:**

- [ ] Use responsive design instead of separate mobile URLs
- [ ] The mobile version's content is identical to the desktop one
- [ ] Images are optimised for mobile
- [ ] Buttons and interactive elements are an appropriate size for touch screens
- [ ] You don't use intrusive popups that are penalised on mobile
- [ ] Acceptable loading speed on 3G

## HTTPS and security

HTTPS has been a ranking factor confirmed by Google since 2014. A site without an SSL certificate shows the "Not secure" warning in the browser, which reduces user trust and CTR.

In 2025, HTTPS is the minimum standard: no website should be served over HTTP. Services such as Let's Encrypt provide free certificates, and some hosting providers include them automatically.

**Additional security points that affect SEO:**

- Configure security headers correctly (HSTS, CSP, X-Frame-Options)
- Avoid mixed content (loading HTTP resources on HTTPS pages)
- Keep the CMS and plugins up to date to avoid hacks that could lead to manual penalties

## 404 errors and redirects

404 errors (page not found) and poorly implemented redirects waste crawl budget and can dilute the authority of incoming links.

**Best practices:**

- Implement 301 (permanent) redirects when you change a URL, not 302 (temporary)
- Avoid redirect chains (A → B → C → D). A single hop is enough.
- Monitor 404 errors in Google Search Console and fix the most critical ones
- Create a custom 404 page that helps the user navigate to relevant content
- When you remove a page without replacing it, return a 410 (Gone) instead of a 404

## Technical SEO audit: where to start

If you are going to carry out a technical audit of a site, this is the recommended sequence:

1. **Crawl with Screaming Frog**: generates a complete inventory of URLs, detects 4xx and 5xx errors, redirects, incorrect canonicals, duplicate meta tags and indexing problems
2. **Google Search Console**: review the coverage report, Core Web Vitals, mobile usability issues and any active manual penalties
3. **PageSpeed Insights**: analyses performance page by page and gives specific recommendations
4. **Ahrefs or Semrush Site Audit**: a complete analysis combining crawling, backlink analysis and performance metrics

Technical SEO is the foundation on which everything else is built. Without a correctly configured infrastructure, neither the best content nor the best link building strategy will bear fruit. As a developer, you have in your hands the ability to build sites that Google understands, values and ranks.
