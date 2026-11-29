---
title: "Vue.js and Nuxt questions you will be asked in interviews (with answers)"
description: "15 frequent Vue.js questions and 10 Nuxt questions in technical interviews: Composition API, reactivity, Pinia, SSR vs SSG, middleware, SEO and much more."
pubDate: 2025-08-15
author: "Pablo Alcalde García"
tags: ["vue", "nuxt", "interviews", "frontend", "javascript"]
draft: false
---

If you are preparing for a frontend interview with a Vue.js or Nuxt stack, this article is for you. I have gathered the 25 questions that come up most often in hiring processes for junior and mid positions with these frameworks, together with clear answers and code examples you can use as a reference.

Important: don't memorise them mechanically. Understand the concepts, play with the examples in your own project and build your own explanation. That is what makes the difference in an interview.

---

## Vue.js questions

### 1. What is the difference between the Composition API and the Options API?

This is almost guaranteed in any Vue interview today.

**Options API** (compatible with Vue 2 and Vue 3) organises the code by option type: `data`, `methods`, `computed`, `watch`, `lifecycle hooks`. It is more intuitive for people coming from Vue 2 or for simple components.

**Composition API** (Vue 3) organises the code by logical functionality, using functions such as `ref`, `reactive`, `computed`, `watch` inside `setup()` or with `<script setup>`. Its big advantage is that it lets you extract logic into reusable **composables**.

```vue
<!-- Options API -->
<script>
export default {
  data() {
    return { count: 0 };
  },
  methods: {
    increment() { this.count++; }
  }
};
</script>

<!-- Composition API with <script setup> -->
<script setup>
import { ref } from 'vue';
const count = ref(0);
const increment = () => count.value++;
</script>
```

The Composition API does not replace the Options API: both coexist in Vue 3. The current recommendation for new projects is to use the Composition API with `<script setup>`.

---

### 2. How does Vue's reactivity system work?

Vue 3 uses JavaScript Proxies to intercept read and write operations on reactive objects. When you access a reactive property inside an effect (computed, watch, template), Vue records that dependency. When the property changes, Vue notifies all the effects that depend on it and re-runs them.

```javascript
import { ref, computed, watchEffect } from 'vue';

const name = ref('Pablo');
const greeting = computed(() => `Hello, ${name.value}`);

watchEffect(() => {
  console.log(greeting.value); // Re-runs when name changes
});

name.value = 'Ana'; // Triggers the watchEffect
```

The difference between `ref` and `reactive`: `ref` wraps a primitive or complex value in an object with `.value`, while `reactive` makes a whole object reactive (without needing `.value`).

---

### 3. When should you use `computed` vs `watch`?

**`computed`:** for derived values that are calculated from other reactive data. It is cached and only recalculates when its dependencies change. Use it when you need to transform or combine reactive data.

**`watch`:** for side effects in response to changes: API calls, DOM manipulation, asynchronous operations. Use it when a change in one piece of data should trigger something that is not just a calculation.

```javascript
// computed: derived value
const priceWithVat = computed(() => price.value * 1.21);

// watch: side effect when data changes
watch(userId, async (newId) => {
  userData.value = await fetchUser(newId);
});
```

---

### 4. What are lifecycle hooks in Vue 3?

Lifecycle hooks are functions that run at specific moments in a component's life cycle.

The main ones in Vue 3 with the Composition API:

- `onBeforeMount` / `onMounted`: before/after the component is mounted in the DOM
- `onBeforeUpdate` / `onUpdated`: before/after the component is updated
- `onBeforeUnmount` / `onUnmounted`: before/after the component is destroyed
- `onErrorCaptured`: when an error bubbles up from a child component

```javascript
import { onMounted, onUnmounted } from 'vue';

onMounted(() => {
  console.log('Component mounted, the DOM is available');
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize); // cleanup
});
```

---

### 5. What is the difference between Pinia and Vuex?

**Vuex** is the official store for Vue 2 (although it works with Vue 3). It has a rigid structure: state, getters, mutations (synchronous), actions (asynchronous). Mutations are mandatory to change the state.

**Pinia** is the official store for Vue 3. It is simpler, more flexible and has better TypeScript support. It doesn't require mutations: you can change the state directly in the actions. It works natively with the Composition API.

```javascript
// Pinia store
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', () => {
  const user = ref(null);
  const isLoggedIn = computed(() => !!user.value);

  async function login(credentials) {
    user.value = await authApi.login(credentials);
  }

  return { user, isLoggedIn, login };
});
```

For new Vue 3 projects, Pinia is the recommended choice.

---

### 6. What are composables and what are they for?

Composables are functions that encapsulate and reuse stateful logic using the Composition API. They are the equivalent of React Hooks, but in Vue.

```javascript
// useCounter.js - reusable composable
import { ref } from 'vue';

export function useCounter(initialValue = 0) {
  const count = ref(initialValue);
  const increment = () => count.value++;
  const decrement = () => count.value--;
  const reset = () => (count.value = initialValue);

  return { count, increment, decrement, reset };
}

// In any component
const { count, increment } = useCounter(10);
```

Composables are the main pattern for reusing logic in Vue 3, replacing the mixins of Vue 2.

---

### 7. How does `v-model` work on custom components?

In a child component, `v-model` is syntactic sugar for `:modelValue` (prop) + `@update:modelValue` (emit).

```vue
<!-- Parent component -->
<MyInput v-model="text" />

<!-- Equivalent to -->
<MyInput :modelValue="text" @update:modelValue="text = $event" />

<!-- Child component MyInput.vue -->
<script setup>
const props = defineProps(['modelValue']);
const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <input
    :value="props.modelValue"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>
```

In Vue 3, you can have multiple `v-model` bindings on one component: `v-model:title`, `v-model:description`, etc.

---

### 8. What is Teleport in Vue 3?

`<Teleport>` lets you render a component's content into a different DOM node from the parent component, even though it logically still belongs to that component.

It is ideal for modals, tooltips, dropdowns or any element that needs to be outside its component's tree for styling or z-index reasons.

```vue
<template>
  <button @click="show = true">Open modal</button>

  <Teleport to="body">
    <div v-if="show" class="modal">
      <p>Modal content rendered in body</p>
      <button @click="show = false">Close</button>
    </div>
  </Teleport>
</template>
```

---

### 9. What is the difference between `ref` and `reactive`?

- `ref`: accepts any kind of value (primitives or objects). You access the value with `.value`. When you use objects with `ref`, it internally uses `reactive`.
- `reactive`: only accepts objects/arrays. You don't need `.value`. It doesn't work well with destructuring (you lose reactivity).

```javascript
const count = ref(0); // needs .value
count.value++;

const state = reactive({ name: 'Pablo', age: 30 }); // no .value
state.name = 'Ana';

// Problem with destructuring reactive
const { name } = state; // name is no longer reactive
// Solution: use toRefs
const { name } = toRefs(state); // name is reactive
```

---

### 10. What are provide/inject?

They are a mechanism for passing data from a parent component to any deep descendant, without needing "prop drilling" (passing props through every intermediate level).

```javascript
// Parent or root component
import { provide, ref } from 'vue';
const theme = ref('dark');
provide('theme', theme);

// Grandchild component (any depth)
import { inject } from 'vue';
const theme = inject('theme');
```

They are useful for global configuration, theming or context data that many components need. For complex state shared across many components, Pinia is still the better choice.

---

### 11. How does the Virtual DOM work in Vue?

Vue keeps an in-memory representation of the DOM (the Virtual DOM or VDOM) as a tree of JavaScript objects. When the state changes, Vue generates a new VDOM, compares it with the previous one (a process called "diffing") and applies only the minimum necessary changes to the real DOM. This is more efficient than manipulating the DOM directly on every change.

Vue 3 optimised the diffing algorithm with compile-time heuristics: the template compiler marks which parts are static (they don't need diffing) and which are dynamic.

---

### 12. What is `<Suspense>` in Vue 3?

`<Suspense>` is a built-in component that handles the loading state of asynchronous components, showing a fallback while the component loads.

```vue
<Suspense>
  <template #default>
    <AsyncComponentThatUsesAwait />
  </template>
  <template #fallback>
    <LoadingSpinner />
  </template>
</Suspense>
```

It works with components that use `async setup()` or dynamic import. It is especially useful in Nuxt, where many composables are asynchronous.

---

### 13. What are slots?

Slots let you pass content from the parent to the child, as if they were "holes" in the child component's template.

```vue
<!-- Card.vue component -->
<template>
  <div class="card">
    <slot name="header" />
    <slot /> <!-- default slot -->
    <slot name="footer" />
  </div>
</template>

<!-- Usage in the parent -->
<Card>
  <template #header><h2>Title</h2></template>
  <p>Body content</p>
  <template #footer><button>Action</button></template>
</Card>
```

Scoped slots go further: the child can pass data back to the parent through the slot.

---

### 14. When should you use `shallowRef` or `shallowReactive`?

When you have very large or deeply nested objects and you don't need Vue to be reactive to changes at deeper levels. "Shallow" reactivity only watches the top level.

```javascript
const state = shallowRef({ list: Array(10000).fill({...}) });
// Changes to state.value are reactive
// Changes to state.value.list[0] are NOT reactive
```

Useful for optimising performance in specific cases where deep reactivity is a bottleneck.

---

### 15. What are `defineProps` and `defineEmits` in `<script setup>`?

They are compiler macros available in `<script setup>` to define the component's props and events in a typed and concise way.

```vue
<script setup>
const props = defineProps({
  title: { type: String, required: true },
  active: { type: Boolean, default: false }
});

const emit = defineEmits(['change', 'close']);

function handle() {
  emit('change', 'new value');
}
</script>
```

With TypeScript you can use the generic syntax: `defineProps<{ title: string; active?: boolean }>()`.

---

## Nuxt questions

### 16. What is the difference between SSR, SSG and ISR in Nuxt?

This is the most important Nuxt question and the one that most separates candidates who really know it from those who have only touched it briefly.

**SSR (Server-Side Rendering):** the HTML is generated on the server on every request. Ideal for pages with data that changes frequently or that depends on the user. The server receives the request, fetches the data and returns complete HTML.

**SSG (Static Site Generation):** the HTML is generated at build time for all known routes. The resulting static files are served from a CDN. Extremely fast, ideal for blogs, documentation or any content that doesn't change between requests.

**ISR (Incremental Static Regeneration):** combines the best of SSR and SSG. Pages are generated statically but with a lifetime (TTL). When the TTL expires, the next visit regenerates the page on the server. Available in Nuxt through `routeRules`.

```typescript
// nuxt.config.ts - routeRules configuration
export default defineNuxtConfig({
  routeRules: {
    '/': { prerender: true },           // SSG
    '/blog/**': { isr: 3600 },          // ISR every hour
    '/dashboard/**': { ssr: true },     // SSR always
    '/static-page': { static: true }    // Pure static
  }
});
```

---

### 17. What are Nuxt composables?

Nuxt auto-imports a set of useful composables available throughout the application:

- `useRoute()` / `useRouter()`: access to the current route and programmatic navigation
- `useFetch()` / `useAsyncData()`: data fetching with SSR support
- `useState()`: state shared between server and client that hydrates correctly
- `useRuntimeConfig()`: access to runtime configuration (environment variables)
- `useHead()` / `useSeoMeta()`: manipulating meta tags for SEO
- `useNuxtApp()`: access to the Nuxt application instance
- `navigateTo()`: programmatic navigation

```javascript
// Fetching with correct SSR
const { data, pending, error } = await useFetch('/api/posts');

// State shared between server and client
const count = useState('globalCount', () => 0);
```

---

### 18. How does middleware work in Nuxt?

Middleware are functions that run before rendering a page or group of pages. They are used for authentication, redirects, data validation, etc.

There are three types:

**Inline (in the page component):**
```javascript
definePageMeta({
  middleware: (to, from) => {
    if (!useAuthStore().isLoggedIn) {
      return navigateTo('/login');
    }
  }
});
```

**Named (in `/middleware/`):**
```javascript
// middleware/auth.ts
export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore();
  if (!auth.isLoggedIn) return navigateTo('/login');
});

// In the page
definePageMeta({ middleware: 'auth' });
```

**Global (applied to all routes):** add `.global` to the file name: `middleware/logging.global.ts`.

---

### 19. How do you handle SEO in Nuxt?

Nuxt makes SEO easier with several built-in tools:

```vue
<script setup>
useSeoMeta({
  title: 'My page',
  description: 'SEO description of 150-160 characters',
  ogTitle: 'My page on Open Graph',
  ogImage: 'https://example.com/image.jpg',
  twitterCard: 'summary_large_image',
});
</script>
```

For dynamic titles with a template:
```javascript
// app.vue or nuxt.config.ts
useHead({
  titleTemplate: '%s | My Website'
});
```

With SSR, these meta tags are generated on the server and are available to search engine crawlers and social networks from the very first request, which is fundamental for SEO.

---

### 20. What are Nuxt plugins?

Plugins in Nuxt are files that run before the application is mounted. They are used to register global components, initialise third-party libraries, configure Vue instances, etc.

```javascript
// plugins/myPlugin.ts
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('focus', {
    mounted(el) { el.focus(); }
  });

  return {
    provide: {
      myService: new MyService()
    }
  };
});

// Access the service in components
const { $myService } = useNuxtApp();
```

The `.client.ts` suffix makes the plugin run only on the client; `.server.ts`, only on the server.

---

### 21. How do API routes work in Nuxt (server routes)?

Nuxt lets you create API endpoints inside the same project in the `/server/api/` folder. These run on the server and never reach the client.

```javascript
// server/api/users/[id].get.ts
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  const user = await db.users.findOne(id);
  return user;
});

// In the component
const { data } = await useFetch(`/api/users/${id}`);
```

This is very useful for making calls to databases or third-party APIs without exposing credentials to the client.

---

### 22. What is the difference between `useFetch` and `useAsyncData`?

Both are for fetching data with SSR support (the data is fetched on the server and hydrated on the client without making the request again):

- `useFetch(url)` is a wrapper of `useAsyncData` for the common case of making an HTTP request
- `useAsyncData(key, handler)` is more flexible: it accepts any asynchronous function, not only HTTP requests

```javascript
// useFetch - for simple HTTP requests
const { data } = await useFetch('/api/posts');

// useAsyncData - for more complex logic
const { data } = await useAsyncData('posts', async () => {
  const posts = await db.posts.findAll();
  return posts.map(transformPost);
});
```

The key is always to provide a unique `key` in `useAsyncData` so that Nuxt can cache and deduplicate correctly.

---

### 23. How do you configure environment variables in Nuxt?

Nuxt distinguishes between public environment variables (accessible on the client and the server) and private ones (server only):

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  runtimeConfig: {
    // Server only
    dbPassword: process.env.DB_PASSWORD,
    // Public (client and server)
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE
    }
  }
});

// In components or composables
const config = useRuntimeConfig();
config.public.apiBase; // available on client and server
config.dbPassword; // only available on the server
```

---

### 24. What is the `@nuxt/content` module?

Nuxt Content is a module that turns the `/content` directory into a file-based database of Markdown, YAML or JSON. It lets you build blogs, documentation or any content-based site with MDX and built-in full-text search.

---

### 25. What hydration strategy does Nuxt use?

Nuxt uses full hydration by default: the HTML is generated on the server with all the data, and then Vue "hydrates" the static HTML, turning it into an interactive SPA on the client. Since Nuxt 3.7, it also supports lazy hydration with lazy components and server-side rendering of specific components with `<NuxtIsland>`.

---

## Conclusion

Mastering these questions prepares you for the vast majority of Vue.js and Nuxt interviews. But remember: the difference between a good and an excellent answer in an interview is depth. Don't stop at the definition; add when you would use each thing, what trade-offs it implies and a concrete example from your real experience.
