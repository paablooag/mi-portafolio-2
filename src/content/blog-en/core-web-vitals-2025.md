---
title: "Core Web Vitals 2025: what they are, how to measure and improve them"
description: "A complete guide to Core Web Vitals 2025: LCP, INP and CLS explained in detail with practical optimisation strategies and recommended measurement tools."
pubDate: 2025-05-05
author: "Pablo Alcalde García"
tags: ["seo", "core-web-vitals", "performance", "ux"]
draft: false
---

## What the Core Web Vitals are

The Core Web Vitals are a set of metrics defined by Google that measure specific aspects of the user experience on a web page: loading speed, responsiveness to interactions and the visual stability of the layout. Since 2021 they have been an official part of Google's ranking algorithm, as part of the Page Experience signals.

In other words: Google doesn't only value your content being relevant and having quality backlinks. It also wants to know whether your site offers a satisfactory experience. A page that takes five seconds to load, that reacts slowly to clicks or whose elements shift unexpectedly while the user tries to read, does not deserve a top position even if its content is excellent.

The three Core Web Vitals in 2025 are:

- **LCP** (Largest Contentful Paint): loading
- **INP** (Interaction to Next Paint): responsiveness
- **CLS** (Cumulative Layout Shift): visual stability

## LCP: Largest Contentful Paint

### What it measures

LCP measures the time it takes for the largest content element visible in the viewport (the part of the screen visible without scrolling) to load. It is usually a hero image, an article cover image or, on pages without large images, a block of text.

### Google's thresholds

| Score | LCP value |
|---|---|
| Good | Under 2.5 seconds |
| Needs improvement | Between 2.5 and 4 seconds |
| Poor | Over 4 seconds |

### Most frequent causes of slow LCP

- Unoptimised images or heavy images in old formats (JPG/PNG)
- LCP image without preload
- High server response time (TTFB)
- CSS that blocks rendering
- JavaScript that delays loading of the main content
- Lazy-loaded images that are the LCP element (a frequent mistake)

### Optimisation strategies

**1. Identify the LCP element**

Before optimising, you need to know which element is the LCP of each page. PageSpeed Insights and Lighthouse show it clearly. In many cases it is the hero image or the main banner.

**2. Preload the LCP element**

If the LCP is an image, add a preload in the HTML `<head>`:

```html
<link rel="preload" as="image" href="/hero-image.webp" fetchpriority="high">
```

This tells the browser to download that image with high priority before processing the other resources.

**3. Optimise the images**

- Convert images to WebP or AVIF format (30-50% lighter than JPG)
- Compress without noticeable loss using Squoosh or Sharp
- Define dimensions in the HTML (`width` and `height`)
- Use `srcset` to serve different sizes depending on the device

**4. Improve the TTFB**

- Use a CDN to serve the HTML from servers closer to the user
- Implement server caching (Redis, Varnish)
- Check whether the origin server responds slowly (low-performance hosting)

**5. Remove render-blocking CSS and JS**

- Inline the critical CSS (above the fold) directly in the HTML
- Load non-critical CSS deferred
- Apply `defer` or `async` to scripts that are not needed for the initial render

## INP: Interaction to Next Paint

### What it measures

INP (Interaction to Next Paint) is the metric that replaced FID (First Input Delay) in March 2024. While FID only measured the first interaction, INP measures the page's responsiveness throughout the user's entire visit.

Specifically, INP records the time between the user interacting (click, tap, key press) and the moment the browser paints the visual response to that interaction. The value taken is the 75th percentile of all the interactions in a session.

### Google's thresholds

| Score | INP value |
|---|---|
| Good | Under 200ms |
| Needs improvement | Between 200ms and 500ms |
| Poor | Over 500ms |

### Most frequent causes of high INP

- Long Tasks on the JavaScript main thread that block the response to interactions
- Event handlers that are too expensive
- Renders in React, Vue or other frameworks that recalculate the DOM inefficiently
- Third parties (analytics scripts, chatbots, ads) that consume main-thread resources

### Optimisation strategies

**1. Identify the slow interactions**

Use the Performance panel in Chrome DevTools to record a session and see which tasks block the main thread. Look for Long Tasks (yellow blocks longer than 50ms).

**2. Split the Long Tasks**

Use `scheduler.yield()` or the `queueMicrotask` API to split long tasks into smaller pieces that let the browser respond to interactions in between.

**3. Defer third-party JavaScript**

Analytics scripts, chatbots and marketing tools are often large consumers of the main thread. Load them deferred or use the Partytown library to run them in a Web Worker.

**4. Optimise the event handlers**

Avoid expensive operations directly inside event handlers. Use `requestAnimationFrame` for visual operations and `setTimeout` with zero delay for non-urgent work.

**5. Use Web Workers**

Computationally intensive work (data parsing, compression, encryption) should move to Web Workers to free the main thread.

## CLS: Cumulative Layout Shift

### What it measures

CLS measures a page's visual instability: how much layout elements shift unexpectedly while the user tries to interact with the content. A high CLS is why, when you try to click a button, an ad suddenly appears on top and you end up pressing the wrong place.

The CLS score is calculated as the sum of all unexpected layout shift sessions, weighted by the fraction of the viewport affected and the distance moved.

### Google's thresholds

| Score | CLS value |
|---|---|
| Good | Under 0.1 |
| Needs improvement | Between 0.1 and 0.25 |
| Poor | Over 0.25 |

### Most frequent causes of high CLS

- Images without dimensions defined in the HTML
- Ads, iframes or embeds without reserved space
- Web fonts that cause FOIT (Flash of Invisible Text) or FOUT (Flash of Unstyled Text)
- Dynamically injected content above existing content
- Animations that affect layout properties (top, left, width, height)

### Optimisation strategies

**1. Always define width and height on images**

```html
<!-- Bad -->
<img src="photo.jpg" alt="description">

<!-- Good -->
<img src="photo.jpg" alt="description" width="800" height="450">
```

With the dimensions defined, the browser reserves the space before the image loads, avoiding the shift.

**2. Reserve space for ads and iframes**

Define a minimum height for ad containers even when the ad hasn't loaded yet. It is better to show a blank space than an unexpected shift.

**3. Optimise web fonts**

Use `font-display: optional` to prevent web fonts from shifting the content. Alternatively, preload critical fonts with `<link rel="preload">`.

**4. Prefer CSS for animations**

Use `transform` and `opacity` for animations instead of properties that affect the layout (top, left, width, margin). Transform properties are processed in the compositor and don't generate CLS.

## Tools to measure the Core Web Vitals

### PageSpeed Insights

Google's free tool that combines lab data (Lighthouse) with real field data (Chrome User Experience Report). Available at [pagespeed.web.dev](https://pagespeed.web.dev). It provides an overall score and breaks down each metric with specific recommendations.

### Google Search Console

In the "Experience" > "Core Web Vitals" report you can see the status of all the URLs on your site based on real field data from Chrome users. It classifies URLs as "Good", "Needs improvement" and "Poor".

### Lighthouse

Built into Chrome DevTools (Lighthouse tab) and available as a CLI or Node.js module. It runs lab audits that don't depend on real user data, which makes it ideal for testing during development.

### Chrome DevTools Performance panel

For deep diagnosis, the DevTools Performance panel lets you record sessions and analyse frame by frame what happens on the main thread, which resources block rendering and where layout changes occur.

### Web Vitals extension

The official Chrome Web Vitals extension shows the LCP, INP and CLS values of any page in real time while you browse.

## Field data vs lab data

An important distinction: lab data (Lighthouse, PageSpeed in lab mode) simulates a page load under controlled conditions. Field data (CrUX Report, Search Console) shows the real values experienced by real users on different devices, connections and conditions.

Google uses **field data** for ranking, not lab data. That is why it is possible to have a high Lighthouse score but poor field values (or the other way round).

Always prioritise improving field data. If you don't have enough traffic for Google to generate field data for your site, lab data is the best available approximation.

The Core Web Vitals are not static metrics: Google may revise them or add new ones in the future. Keep up to date with the updates on Google's web developers blog.
