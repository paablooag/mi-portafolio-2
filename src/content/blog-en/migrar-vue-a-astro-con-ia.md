---
title: "Migrating a Vue.js project to Astro using AI: a case study"
description: "A case study of migrating from Vue.js to Astro with AI help: planning, component conversion, Islands Architecture and lessons learned."
pubDate: 2025-06-25
author: "Pablo Alcalde García"
tags: ["vue", "astro", "migration", "ai", "frontend"]
draft: false
---

A few months ago I migrated my personal portfolio from Vue.js to Astro. It was not a huge project (around 30 components, some static pages and a simple blog), but the migration taught me a lot about how to use AI effectively for this kind of task and about when Astro is the right choice. In this article I walk you through the whole process, with the wins and the mistakes.

## Why migrate from Vue to Astro

The most important question before starting any migration is: is the effort worth it? In my case there were clear technical reasons.

### The performance problem with content sites

Vue.js is an excellent framework for interactive web applications. The problem is that many projects that use Vue are not really interactive applications; they are content sites (blogs, portfolios, landing pages) that only have interactivity in a few specific elements.

For these sites, Vue has a high cost: the whole framework is loaded in the browser, JavaScript runs to hydrate the HTML, and the Time to Interactive is longer than necessary. In a portfolio, 90% of the page is static content. Why ship and run JavaScript just to render text and images?

### SEO and Core Web Vitals

Search engines value performance. The Lighthouse scores of my Vue portfolio were in the 70-80 range, which isn't bad, but it could be better. Moreover, Vue's SSR (Server-Side Rendering) requires additional configuration (Nuxt), whereas Astro generates static HTML by default.

### Astro's proposition

Astro was born with a very specific philosophy: **ship zero JavaScript by default**, only when it is needed. Its main advantages are:

- **Static HTML**: pages are generated at build time, with no unnecessary JavaScript
- **Islands Architecture**: only the components that need interactivity load JavaScript
- **Framework-agnostic**: you can use Vue, React, Svelte or Solid components in the same project
- **Native Markdown support**: ideal for blogs and documentation
- **Exceptional performance**: Lighthouse scores of 95-100 are common

## Planning the migration

Before writing a single line of code, I spent time planning. This is where AI was very useful from the start.

### Initial audit with Claude

I shared the project structure with Claude and asked it to analyse which components had real interactivity and which were purely static:

```
I have a portfolio in Vue.js. I'm going to show you the list of components
and a brief description of what each one does.
Classify them into three categories:
1. Completely static (can be converted to pure Astro)
2. Light interactivity (forms, toggles, simple animations)
3. Complex interactivity (need to maintain state, complex events)

This classification will help me prioritise what to migrate first.
```

The result was revealing: 70% of my components were completely static. Only the contact form and the project filter had real interactivity.

### Phased migration plan

Based on the analysis, I defined three phases:

**Phase 1**: migrate the base structure (layout, header, footer, static pages)
**Phase 2**: migrate the blog (move from manual Markdown to Astro's Content Collections)
**Phase 3**: migrate the components with interactivity (keep them in Vue as islands)

## How to use Claude and GPT to convert components

### Converting static components

A static Vue component (just a template, with no relevant reactive logic) converts to Astro quite directly. I gave Claude a Vue component and asked for the Astro version:

```
Convert this Vue 3 component to an .astro component.
Rules:
- There is no reactive state to maintain
- Props must be declared with Astro.props
- Astro's <script> block goes in the frontmatter (between ---)
- CSS can go in <style> at the end of the file
- Remove any Vue directives (v-if, v-for, :class, etc.)
  and replace them with the equivalent Astro syntax
- If you use v-for, use {array.map(...)} in JSX-like syntax

[Vue component]
```

The result was 90% correct for most components. The most common differences I had to adjust manually were:

- **v-if vs conditionals in Astro**: `{condition && <Element />}` or `{condition ? <A /> : <B />}`
- **Conditional classes**: `:class="{ active: isActive }"` → `class:list={['active', { active: isActive }]}`
- **Slots**: the slot syntax is slightly different

### Converting components with v-for and dynamic data

For components that iterate over arrays (project lists, skill cards, etc.), the pattern is also direct:

**Vue:**
```vue
<template>
  <div class="projects-grid">
    <ProjectCard
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />
  </div>
</template>

<script setup>
const props = defineProps({ projects: Array })
</script>
```

**Astro:**
```astro
---
const { projects } = Astro.props;
import ProjectCard from './ProjectCard.astro';
---

<div class="projects-grid">
  {projects.map(project => (
    <ProjectCard project={project} />
  ))}
</div>
```

### Keeping Vue components as islands

For components with real interactivity (the contact form, the project filter), Astro lets you keep the original Vue component and load it as an "island":

```astro
---
import ContactForm from '../components/ContactForm.vue';
---

<!-- client:load means it hydrates when the page loads -->
<ContactForm client:load />

<!-- client:visible means it hydrates when it enters the viewport -->
<ProjectFilter client:visible />

<!-- client:idle means it hydrates when the browser is idle -->
<Newsletter client:idle />
```

This is Astro's real magic: you can keep the Vue components that already work and only pay the cost of JavaScript on the ones that really need it.

## Islands Architecture: what it is and why it matters

Islands Architecture is Astro's central concept, and understanding it well changes how you think about frontend development.

Imagine your page as an ocean of static HTML with "islands" of interactivity. The static HTML is served immediately without JavaScript. The islands hydrate independently, in parallel, and only when they are needed.

This contrasts with the SPA (Single Page Application) model, where all the JavaScript loads at once and then runs to create the HTML. In Islands Architecture, the HTML already exists; the JavaScript only adds interactivity where it is needed.

### Measurable benefits

After the migration, my performance metrics changed significantly:

- **First Contentful Paint**: from 1.8s to 0.4s
- **Largest Contentful Paint**: from 2.5s to 0.8s
- **Total Blocking Time**: from 320ms to 0ms
- **Lighthouse score**: from 78 to 98

These are not small numbers. The difference in user experience is noticeable.

## The blog with Astro Content Collections

Migrating the blog was the part where Astro won most clearly. In Vue I managed the blog fairly manually (or with a Vite plugin). Astro has built-in Content Collections that do this work elegantly.

### Setting up Content Collections

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.date(),
    author: z.string(),
    tags: z.array(z.string()),
    draft: z.boolean().default(false)
  })
});

export const collections = { blog };
```

Once the collections are configured, Astro automatically validates the frontmatter of each Markdown file, generates TypeScript types for the entries, and allows typed queries to fetch the posts.

I asked Claude to help me migrate the blog's listing and detail pages:

```
I have a Vue page that lists blog articles.
The articles are now in src/content/blog/ as Markdown with Astro Content Collections.
Convert the page to Astro using getCollection('blog') to fetch the posts.
Filter out the drafts in production (import.meta.env.PROD).
Sort by pubDate descending.
Generate the static routes with getStaticPaths.
```

## What you lose and what you gain

### What you lose when moving from Vue to Astro

**Native reactivity**: if your project has complex state shared across many components, Astro doesn't have as elegant a solution as Pinia or Vuex. You can use stores with nanostores, but it is different.

**The Vue ecosystem**: some Vue libraries have no direct equivalent in Astro. Things such as Vue Router (although Astro has its own routing system) or UI libraries very specific to Vue.

**Hot Module Replacement**: Vite + Vue's HMR is very smooth. Astro also has HMR, but the mental model is different.

### What you gain

**Performance**: we have already quantified it. The difference in Lighthouse scores is real and measurable.

**Simplicity for content sites**: if your project is mainly static content, Astro is simpler. You don't need to think about hydration, Vue context or the component lifecycle for static pages.

**Improved SEO**: static HTML is easier to index. Time to First Byte (TTFB) is lower. The Core Web Vitals improve.

**Framework flexibility**: you can mix Vue, React and Svelte in the same project if you need to. Useful when you have components from different origins.

## Lessons learned

**AI speeds up the mechanical conversion a lot**: converting Vue syntax to Astro is mechanical work and LLMs do it well. What still requires human judgement is deciding which components are islands and which are static.

**The complex 20% takes 80% of the time**: simple components migrate in minutes. Those with complex interactivity or external dependencies can take hours.

**Astro isn't for everything**: if your project is a real web application (dashboard, SaaS tool, application with lots of state), Vue, React or Svelte are better options. Astro shines on content sites.

**Astro's file system is intuitive**: the convention that pages live in `src/pages/` and the file name defines the route is simple and effective.

**Content Collections is one of Astro's best features**: automatic frontmatter validation, automatically generated TypeScript types, and the query API make managing Markdown content a pleasure.

## Conclusion

Migrating from Vue to Astro, with AI help, was one of the best technical decisions I made for this project. Performance improved dramatically, the code got simpler, and the workflow for adding new content is much more pleasant.

If you have a content project in Vue (blog, portfolio, landing page, documentation) and performance or SEO matter to you, migrating to Astro is worth it. With AI doing the mechanical syntax conversion, the effort is significantly smaller than you might expect.

The starting point: analyse what percentage of your project is really interactive. If the answer is "less than 30%", Astro is probably the right tool for you.
