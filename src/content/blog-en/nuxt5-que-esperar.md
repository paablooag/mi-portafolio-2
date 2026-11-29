---
title: "Nuxt 5: what to expect and when it will arrive"
description: "Everything known about Nuxt 5: published RFCs, bundling improvements with Vite 6 and Rolldown, Nitro integration, Vue 3.5+ support and how to prepare."
pubDate: 2025-09-15
author: "Pablo Alcalde García"
tags: ["nuxt", "nuxt5", "vue", "frontend", "roadmap"]
draft: false
---

## The context: why we're already talking about Nuxt 5

With Nuxt 4 barely stabilised, it may seem premature to talk about version 5. However, the Nuxt team and the UnJS community are remarkably transparent about their future plans: RFCs (Requests for Comments) are published openly on GitHub, maintainers talk at conferences about the framework's direction, and emerging patterns in the Vue ecosystem give us clear clues about where all this is heading.

This article is not unfounded speculation. It is an analysis of what is known, what is likely and what you should learn now to be prepared when Nuxt 5 arrives.

## What we know: RFCs and official announcements

The Nuxt RFC process is public and accessible in the `nuxt/rfcs` repository on GitHub. Several RFCs relevant to Nuxt 5 are already under discussion or approved.

### RFC: Unifying the UnJS ecosystem

One of the most discussed topics is deeper integration of the UnJS tools (the JavaScript utility ecosystem created by the Nuxt team) directly into the core. Tools such as `unenv`, `unstorage`, `destr` and `ofetch` are already part of the Nuxt ecosystem, but in version 5 this integration is expected to be smoother and the APIs more consistent with each other.

### RFC: New module system

Nuxt's module system is one of its strengths, but it also carries accumulated complexity from several versions. In Nuxt 5, a revision of the module creation API is expected that makes it more predictable and easier to test. Module authors will be able to declare dependencies between modules more explicitly.

### RFC: Middleware system improvements

Nuxt 5's middleware system promises to be more flexible, with better support for asynchronous middleware and a clearer API for distinguishing between global, route and server middleware.

## Vite 6 and Rolldown: the engine under the hood

One of the most anticipated improvements in Nuxt 5 is the adoption of Vite 6 and, more specifically, integration with Rolldown.

### What Rolldown is

Rolldown is a bundler written in Rust, designed to be compatible with the Rollup API but with dramatically higher performance. It is the project developed by the Vite team to eventually replace esbuild and Rollup as Vite's underlying bundler.

The published benchmarks are impressive: Rolldown can be between 10 and 20 times faster than Rollup in large projects, thanks to the native parallelisation Rust allows. For Nuxt projects with many pages and components, this could mean:

- Build times dropping from 60 seconds to 10-15 seconds
- Faster HMR (Hot Module Replacement) during development
- More efficient bundle analysis

### When Rolldown will arrive in Nuxt

Rolldown is under active development and Vite 6 already includes experimental support. The expectation is that Vite 7 (or a minor version of Vite 6) will have Rolldown as a stable bundler, which would then carry over to Nuxt.

Nuxt 5 will probably coincide with this moment of Rolldown maturity, so the framework benefits from these performance improvements from day one.

## Deeper integration with Nitro

Nitro, Nuxt's server engine, is already at version 3 and keeps evolving. In Nuxt 5, even tighter integration with Nitro is expected, enabling:

### More expressive server APIs

The line between client and server code in Nuxt 5 promises to be smoother. `server actions` (actions that run on the server but are invoked from the client) should be easier to define and use, similar to what frameworks such as Next.js have implemented or what Astro Actions propose.

```typescript
// Conceptual example of a server action in Nuxt 5
// server/actions/createUser.ts
export const createUser = defineServerAction(async (data: UserData) => {
  const user = await db.user.create({ data })
  return user
})
```

```vue
<!-- In the component, it's called directly -->
<script setup>
const { execute: create, status } = useServerAction(createUser)
</script>
```

### Native support for edge computing

Nitro already supports multiple runtimes (Node.js, Cloudflare Workers, Vercel Edge, Deno Deploy). In Nuxt 5, edge computing support will be more transparent, with better tooling to detect which runtime APIs are available in each environment.

### Smarter caching

Nuxt 5 promises a more granular cache system, where different parts of the same page can have different cache strategies: the header might have a 24-hour cache, the main content 1 hour, and a real-time data widget no cache.

## Vue 3.5+ and the improvements Nuxt 5 will take advantage of

Nuxt 5 will be built on Vue 3.5 or higher, and there are several Vue features the framework will be able to use better.

### Reactive props destructure

In Vue 3.5, destructuring props in `<script setup>` keeps reactivity. This simplifies component code a lot:

```vue
<!-- Vue 3.4 and earlier: props are not reactive when destructured -->
<script setup>
const props = defineProps<{ title: string; active: boolean }>()
// You must use props.title, you can't destructure
</script>

<!-- Vue 3.5+: reactive destructuring -->
<script setup>
const { title, active = false } = defineProps<{ title: string; active?: boolean }>()
// title and active are automatically reactive
// Defaults are defined directly in the destructuring
</script>
```

Nuxt 5 will be able to generate cleaner code by taking advantage of this Vue feature.

### `useTemplateRef`

Vue 3.5 introduces `useTemplateRef` as the recommended way to access template refs:

```vue
<script setup>
import { useTemplateRef, onMounted } from 'vue'

const inputRef = useTemplateRef('my-input')
onMounted(() => {
  inputRef.value?.focus()
})
</script>

<template>
  <input ref="my-input" />
</template>
```

### SSR improvements

Vue 3.5 includes significant improvements in SSR performance, especially in serialising the application state. Nuxt 5 will be able to use these improvements to reduce the size of the HTML payload sent to the client.

## DX (Developer Experience) improvements

Beyond the technical improvements, Nuxt 5 promises a noticeably better development experience.

### Clearer error messages

One of the most criticised points of Nuxt (and of Vue in general) is that error messages can be cryptic. In Nuxt 5, work is under way on more actionable error messages that tell you not only what went wrong, but also how to fix it.

### Improved DevTools

Nuxt DevTools (the browser extension) is getting new capabilities that will be fully integrated into Nuxt 5: better visualisation of the component tree, a real-time composables inspector, and per-page performance analysis.

### Better support in VSCode and WebStorm

Editor extensions for Nuxt are continuously improving. In Nuxt 5, better autocompletion for routes, composables and the framework's new APIs is expected.

## When Nuxt 5 is expected

This is the million-dollar question, and the honest answer is: there is no confirmed official date.

Based on the Nuxt team's historical pace and the current state of the dependent technologies (especially Rolldown and Vue 3.5), my estimate is:

- **Public beta**: late 2025 or early 2026
- **Release candidate**: Q1-Q2 2026
- **Stable release**: Q2-Q3 2026

But these are my own estimates based on historical patterns, not official information. The Nuxt team works to timelines that put quality ahead of speed.

## How to prepare now

The best way to be ready for Nuxt 5 is to master the technologies it will be built on.

### Learn TypeScript well

TypeScript will be even more central in Nuxt 5 than in Nuxt 4. If you are still avoiding generic types, interfaces and utility types, now is the time to go deeper.

### Get comfortable with Vue's Composition API

Nuxt 5 will assume that you use the Composition API in all your components. If you have projects with the Options API, start migrating gradually.

### Understand Nitro

Nuxt's server APIs are built on Nitro. Knowing Nitro's concepts directly (event handlers, middleware, storage) will give you an advantage when Nuxt 5 exposes more of these capabilities.

### Follow the RFC repository

The `nuxt/rfcs` repository on GitHub is the best source of information about the framework's future. Taking part in the discussions (even just reading the comments) gives you context you won't find in any official documentation yet.

## Conclusion

Nuxt 5 is not a vague promise: it is the natural evolution of a framework that has matured consistently and operates within an ecosystem (Vue, Vite, Nitro, UnJS) that is constantly improving. The most exciting technical changes (Rolldown, server actions, better SSR) promise to make Nuxt 5 the best framework in the Vue ecosystem to date.

The best attitude is to keep building solid projects with Nuxt 4 today, while staying alert to the RFCs and the beta versions when they arrive. The knowledge you acquire now carries over directly to Nuxt 5.
