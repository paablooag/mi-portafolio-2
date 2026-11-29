---
title: "Nuxt 4: everything new and changed compared with Nuxt 3"
description: "A complete review of the most important changes in Nuxt 4: new directory structure, improved routing, performance, TypeScript and updated composables."
pubDate: 2025-03-01
author: "Pablo Alcalde García"
tags: ["nuxt", "nuxt4", "vue", "frontend", "javascript"]
draft: false
---

## Nuxt 4 has arrived: what changes and what stays

When the Nuxt team announced version 4, the community had mixed reactions. After the sometimes traumatic transition from Nuxt 2 to Nuxt 3, many developers feared another disruptive leap. The good news is that Nuxt 4 is a careful evolution, not a revolution. Most Nuxt 3 concepts remain, but are refined and better organised.

In this article I'll go through the most significant changes, what they mean for existing projects and why, in general, these decisions make sense from a developer's point of view.

## New directory structure: the most visible change

The most immediate change you'll notice when creating a new project with Nuxt 4 is the reorganisation of the application directory. In Nuxt 3, all project directories (components, composables, pages, etc.) lived at the root of the repository. In Nuxt 4, an `app/` directory is introduced to contain them.

### Nuxt 3 (previous structure)

```
my-project/
├── components/
├── composables/
├── layouts/
├── pages/
├── plugins/
├── server/
├── nuxt.config.ts
└── package.json
```

### Nuxt 4 (new structure)

```
my-project/
├── app/
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   ├── pages/
│   ├── plugins/
│   └── app.vue
├── server/
├── nuxt.config.ts
└── package.json
```

This separation between application code (`app/`) and server code (`server/`) is much clearer conceptually. In large projects, the previous mix could cause confusion about what runs on the client and what on the server.

The `server/` directory stays at the root to remain consistent with Nitro, the server engine that powers Nuxt.

### Compatibility with Nuxt 3 projects

The important part: if you have an existing Nuxt 3 project, you don't need to migrate to the new structure immediately. Nuxt 4 keeps backwards compatibility and supports the old structure. The new structure is the recommended standard for new projects.

## Changes to the routing system

Nuxt's file-based routing system remains one of its best-loved features, and in version 4 it gets important improvements.

### Typed routes by default

In Nuxt 4, the typed routes system that required extra configuration in Nuxt 3 is now enabled by default. This means `navigateTo()`, `useRoute()` and `<NuxtLink>` components have automatic typing based on your page files.

```typescript
// TypeScript knows this route exists and which params it accepts
const route = useRoute('users-id')
// route.params.id is automatically typed

// Compile-time error if the route doesn't exist
navigateTo({ name: 'page-that-does-not-exist' }) // TypeScript error
```

This improvement eliminates a whole category of runtime bugs: mistyped routes or incorrect parameters are caught in the editor before reaching the browser.

### Prefetching improvements

The `<NuxtLink>` prefetching system has been refined. The component is now smarter about when and what to prefetch, taking into account the user's connectivity and the route's priority.

```astro
<!-- Smart automatic prefetch -->
<NuxtLink to="/about">About me</NuxtLink>

<!-- Explicit prefetch control -->
<NuxtLink to="/heavy-page" :prefetch="false">Heavy page</NuxtLink>
```

### Improved layouts

Layouts in Nuxt 4 now support more granular transitions and integrate better with the page metadata system. It is also easier to change layout programmatically without causing unnecessary re-renders.

## Performance improvements in the core

Nuxt 4 arrives with several performance optimisations in the framework core that benefit all projects without code changes.

### Smarter bundle splitting

The code splitting algorithm has been revised to generate more efficient chunks. In large projects, this can translate into 20-30% reductions in initial bundle size.

### Tree-shaking improvements

Nuxt 4 does more aggressive tree-shaking of its own internal dependencies. Features you don't use (certain server modules, authentication helpers, etc.) are removed more effectively from the final bundle.

### Automatic lazy loading of components

Components in the `components/` directory are now lazy-loaded automatically when Nuxt detects they are not used in the initial render. Previously this required the `Lazy` prefix:

```astro
<!-- Nuxt 3: explicit lazy loading -->
<LazyMyHeavyComponent />

<!-- Nuxt 4: automatic based on usage -->
<MyHeavyComponent />  <!-- lazy if Nuxt detects it isn't critical -->
```

### More efficient hydration

The hydration algorithm has been optimised to reduce main-thread work during the initial load. This directly impacts the INP (Interaction to Next Paint) Core Web Vitals metric.

## Updated and new composables

Composables are the heart of logic in Nuxt applications, and version 4 brings several important updates.

### Improved `useFetch` and `useAsyncData`

These two fundamental composables get improvements in error handling and request deduplication.

```typescript
// Improved error handling with more precise types
const { data, error, status } = await useFetch('/api/users', {
  onResponseError({ response }) {
    // Fully typed response error
    console.error(response.status, response._data)
  },
  // New: deduplication control
  dedupe: 'cancel' // cancels the previous request if called again
})
```

### Stabilised `useRequestEvent`

This composable, which lets you access the HTTP request event in the server context, is now fully stabilised with a cleaner API.

### New utility composables

Nuxt 4 introduces several new utility composables:

- **`usePreviewMode`**: for CMS integrations in preview mode
- **`useResponseHeader`**: to manipulate response headers from components
- **`useServerHeadSafe`**: to safely modify the head in SSR

## Improved TypeScript support

TypeScript has gone from being a first-class citizen to being Nuxt's main language. In version 4, this commitment deepens.

### More complete automatic type generation

The `nuxi prepare` command (or the automatic watch during development) now generates more complete types, including:

- Typed routes (as we saw above)
- Types for runtime configuration
- Types for installed modules
- Autocompletion for `$fetch` with server routes

### Strict mode by default

New Nuxt 4 projects use TypeScript in strict mode by default. This can break existing projects if you migrate without preparation, but results in more robust code and fewer bugs in production.

```json
// tsconfig.json generated by Nuxt 4
{
  "extends": "./.nuxt/tsconfig.json",
  "compilerOptions": {
    "strict": true
  }
}
```

## Updated official modules

The official module ecosystem is also updated to take advantage of Nuxt 4's new capabilities.

### `@nuxt/content` v3

The content module gets a major update with better performance on large collections, improved native MDX support and a more expressive query API.

### Improved `@nuxt/image`

Better integration with modern image optimisation services (Cloudflare Images, Vercel Image Optimization) and more robust support for the AVIF format.

### `@nuxt/ui` v3

The official component library reaches version 3 with a more flexible design system based on CSS tokens, better dark mode support and additional components.

## How it affects existing projects

If you have a Nuxt 3 project, the transition to Nuxt 4 shouldn't be traumatic, but it isn't trivial either. The main points to consider:

### What you'll need to review

1. **Directory structure**: if you want to adopt the new `app/` structure, it requires moving files and updating imports
2. **TypeScript strict mode**: if your code has permissive types, it may generate new errors
3. **Deprecated composables**: some Nuxt 3 composables have updated versions with slightly different APIs
4. **Third-party modules**: some community modules may need time to update

### What you will NOT need to change

1. Vue component logic is 100% compatible
2. Nitro configuration stays compatible
3. Existing plugins and middleware work unchanged
4. Integration with the underlying Vue Router is the same

## Conclusion

Nuxt 4 is what a major version should be: significant improvements in performance, DX and TypeScript, without needlessly breaking what already worked. The team learned from the more difficult Nuxt 2 to 3 transition and made more conservative decisions this time.

If you are starting a new project today, use Nuxt 4 directly. The new directory structure, typed routes by default and the performance improvements justify starting with the current version.

If you have an existing project on Nuxt 3, there is no urgency to migrate. Nuxt 3 still receives security patches and fixes. But start planning the migration: the benefits of stricter TypeScript and better performance are worth the effort in the medium term.
