---
title: "Migrating from Nuxt 3 to Nuxt 4: a step-by-step guide without breaking anything"
description: "A practical guide to migrating a project from Nuxt 3 to Nuxt 4: breaking changes, concrete steps, common errors and tools that ease the transition."
pubDate: 2025-05-10
author: "Pablo Alcalde García"
tags: ["nuxt", "nuxt4", "migration", "vue", "frontend"]
draft: false
---

## Before you start: a migration mindset

Migrating a major framework in an active project is always a process that generates some anxiety. The key to doing it well is not speed, but methodology. A well-planned migration that takes two weeks is infinitely better than a rushed migration that introduces bugs in production.

I have been through several framework migrations on real projects, and what I learn every time is the same: read all the breaking changes before touching a single line of code, have a staging environment to test in, and make small, descriptive commits instead of one giant "migration to Nuxt 4" commit.

This guide is meant to be followed step by step. Don't skip sections even if you think they don't apply to your project.

## Step 0: preparing the environment

Before updating anything, you need a clean, safe starting point.

### Create a dedicated migration branch

```bash
git checkout -b feat/nuxt4-migration
```

Never do a migration directly on `main`. The migration branch lets you work without pressure, revert if something goes badly wrong, and do a code review before merging.

### Make sure you have tests

If your project has tests, make sure they all pass before starting. You need that safety net. If you have no tests... this is a good moment to add at least some integration tests for the critical features.

### Document the current behaviour

Make a list of the project's most critical features and how they behave today. You will use them to verify the migration hasn't broken anything.

## Step 1: update the dependencies

The first concrete change is to update the main package and the official modules.

```bash
# Update Nuxt
npm install nuxt@^4.0.0

# Update official modules (if you use them)
npm install @nuxt/content@^3.0.0
npm install @nuxt/image@^1.10.0
npm install @nuxt/ui@^3.0.0
npm install @nuxtjs/tailwindcss@latest
```

After updating, run the development server and watch all the errors and warnings that appear in the terminal. Don't try to fix them all at once: note them down and work through them methodically.

```bash
npm run dev
```

## Step 2: adopt the new directory structure (optional but recommended)

The new structure with the `app/` directory is the recommended one for Nuxt 4, but it is not immediately mandatory. Nuxt 4 maintains compatibility with the Nuxt 3 structure.

If you decide to migrate the structure (recommended for new projects or projects where you're going to refactor anyway):

```bash
mkdir app
mv components app/
mv composables app/
mv layouts app/
mv pages app/
mv plugins app/
mv app.vue app/
# The server/ directory stays at the root
```

After moving the directories, verify that auto-imports still work. Nuxt 4 looks for components, composables and plugins in `app/` automatically.

### Update explicit imports

If you have explicit imports pointing to directories (something that shouldn't be necessary in Nuxt, but happens), you'll need to update them:

```typescript
// Before
import MyComponent from '~/components/MyComponent.vue'

// After (if you moved to app/)
import MyComponent from '~/app/components/MyComponent.vue'
// Or better: use auto-imports and don't import explicitly
```

## Step 3: review and update nuxt.config.ts

The Nuxt 4 configuration file has some important changes compared with Nuxt 3.

### Changes to the configuration structure

```typescript
// nuxt.config.ts in Nuxt 4
export default defineNuxtConfig({
  // New: compatibility date to ease gradual migration
  compatibilityDate: '2025-01-01',

  // Modules stay the same
  modules: [
    '@nuxt/content',
    '@nuxt/image',
  ],

  // Nitro configuration remains compatible
  nitro: {
    preset: 'vercel'
  },

  // TypeScript now has more options
  typescript: {
    strict: true, // New default in Nuxt 4
    typeCheck: true
  },

  // Experimental features that are stable in Nuxt 4
  // (they no longer need to be under experimental)
  // experimental: {
  //   typedPages: true  // <-- This is now the default, remove it
  // }
})
```

### The `compatibilityDate` option

This is new in Nuxt 4 and very important. It lets you control which set of behaviour changes applies to your project. If you set an old date, Nuxt uses behaviour compatible with older projects. If you set a recent date, you adopt all the new changes.

For a migration from Nuxt 3:
1. Start with a date earlier than Nuxt 4 to reduce the changes all at once
2. Move the date forward gradually as you resolve each set of changes

## Step 4: update deprecated composables

Some Nuxt 3 composables have changed their API or been replaced in Nuxt 4.

### `useFetch` and `useAsyncData`

The main API stays the same, but there are changes to some options:

```typescript
// Nuxt 3
const { data } = await useFetch('/api/data', {
  // 'defer' was an experimental option
  lazy: true
})

// Nuxt 4
const { data } = await useFetch('/api/data', {
  lazy: true, // stays the same
  dedupe: 'cancel' // new option available
})
```

### `useRoute()` with typed routes

If you enable the new typed routes system (active by default), `useRoute()` can now receive the route name as an argument for more precise typing:

```typescript
// Before (Nuxt 3)
const route = useRoute()
const id = route.params.id // type: string | string[]

// After (Nuxt 4 with typed routes)
const route = useRoute('users-id')
const id = route.params.id // type: string (inferred from the page file)
```

### `useState` without serialisation

In Nuxt 4, `useState` requires values to be serialisable (to work correctly with SSR). If you have states with functions or circular references, you'll need to refactor them.

### `@vueuse/core` composables

If you use VueUse (and you should), check that you have the compatible version. Nuxt 4 works with VueUse 11+.

## Step 5: handle the most common breaking changes

These are the problems that most frequently appear when migrating from Nuxt 3 to Nuxt 4:

### 1. TypeScript strict mode

If your project has permissive types or uses `any` frequently, TypeScript's strict mode will generate many errors. My recommendation:

```json
// tsconfig.json - disable strict temporarily for gradual migration
{
  "extends": "./.nuxt/tsconfig.json",
  "compilerOptions": {
    "strict": false, // Temporarily during the migration
    "noImplicitAny": false
  }
}
```

Once the main code is migrated, turn strict back on and fix the type errors gradually.

### 2. Direct Vue imports

In Nuxt 4, some imports that used to work directly from Vue may need to be imported differently:

```typescript
// May need to change depending on the module
import { ref, computed } from 'vue' // Usually stays the same
// vs
import { ref, computed } from '#imports' // Using Nuxt auto-imports
```

### 3. Plugins and execution order

The execution order of plugins in Nuxt 4 can differ in some edge cases. If you have plugins that depend on other plugins, check that the order is still correct by using a numeric prefix in the name:

```
plugins/
├── 01.auth.ts
├── 02.analytics.ts
└── 03.notifications.ts
```

### 4. Global vs route middleware

The way to define global middleware has a subtle change in Nuxt 4. Check that your global middleware has the `.global.ts` extension:

```
middleware/
├── auth.global.ts    # Runs on all routes
└── admin.ts          # Only used when called explicitly
```

## Step 6: verify the server routes

The `server/` directory and Nitro API routes remain largely compatible, but there are a few details to check.

```typescript
// server/api/users.get.ts
export default defineEventHandler(async (event) => {
  // The Nitro/h3 API is compatible
  const query = getQuery(event)

  // But there are new utilities available
  const body = await readBody(event)

  return {
    users: []
  }
})
```

Check server middleware especially if you have any, as it may have changes in how errors are handled.

## Step 7: update third-party module dependencies

Community modules may not be updated for Nuxt 4 immediately. For each third-party module you use:

1. Check its GitHub repository to see whether it supports Nuxt 4
2. Look in the changelog for breaking changes
3. If the module isn't updated, you have three options:
   - Wait for them to update it
   - Replace it with a compatible alternative
   - Patch it temporarily if you are able to

## Common errors and their solutions

### Error: "Cannot find module '#imports'"

This error appears when there is a mismatch between type generation and the code. Solution:

```bash
npm run nuxi prepare
# or
nuxi prepare
```

### Error: "Hydration mismatch"

Hydration errors are stricter in Nuxt 4. If you see these errors, look for code that runs differently on server and client without using `<ClientOnly>` or `onMounted`.

### Error: "Route not found" on typed routes

If you enabled typed routes and see errors about routes that don't exist, regenerate the types:

```bash
nuxi prepare
```

## Tools that ease the migration

### The official Nuxt migration guide

The first resource you should read is the [official Nuxt migration guide](https://nuxt.com/docs/migration). It is extensive and detailed.

### `nuxi` as a diagnostic tool

```bash
# Check the current configuration
npx nuxi info

# Analyse the bundle
npx nuxi analyze
```

### Nuxt codemods

The Nuxt team provides codemods to automate some mechanical changes:

```bash
npx @nuxt/codemods migrate
```

These codemods can automatically update common code patterns, saving you manual work.

## Conclusion

Migrating from Nuxt 3 to Nuxt 4, when well planned, is manageable. The most important changes are the new directory structure, TypeScript strict mode by default and some updates to the composables API. None of these changes is revolutionary if you approach them methodically.

My final recommendation: don't try to migrate everything in a day. Do the migration in phases, verify that things work after each phase, and use your tests as your safety net. The result, a more strongly typed project, with better performance and more aligned with current best practices, is worth the effort.
