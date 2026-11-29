---
title: "How to use AI to migrate web projects without losing your mind"
description: "Discover how LLMs can automate and simplify web project migrations, reducing errors and technical debt, with real examples."
pubDate: 2025-02-18
author: "Pablo Alcalde García"
tags: ["ai", "migration", "projects", "llm", "productivity"]
draft: false
---

Web project migrations have a reputation for being about as close to hell as software development gets. If you have ever had to migrate a large project from Angular 1 to Angular 2, from plain JavaScript to TypeScript, or from Vue 2 to Vue 3, you know exactly what I mean. Weeks of work, hard-to-trace bugs, outdated documentation and the constant anxiety that something will break in production. With the arrival of large language models (LLMs), this picture is changing, and in this article I'll tell you how you can use them to survive your next migration.

## The real problem with migrations

Before talking about solutions, we need to understand the problem well. Migrations are not hard only for technical reasons; they are hard because they concentrate three kinds of debt at the same time.

### Time debt

A migration that "should" take two weeks ends up taking two months. This happens because we underestimate the number of chained dependencies, APIs that changed silently, or code patterns that were documented only in the head of the original developer and nowhere else.

### Error debt

During a migration, broken code doesn't always fail obviously. The tests may pass but the behaviour in production may differ. A utility function may do something slightly different in the new version, and that subtle change may break a critical user flow that nobody tests manually.

### Accumulated technical debt

Migrations are a perfect opportunity to clean up technical debt, but they are also a moment when new debt builds up. The rush to finish leads to compromise solutions that then stay forever.

## How LLMs can help

Artificial intelligence is not going to do the migration for you. That has to be clear from the start. But it can act as an extremely productive copilot at several phases of the process.

### Automatic syntax refactoring

LLMs are excellent at transforming syntax. If you have a Vue 2 component that uses the Options API and you need to convert it to the Vue 3 Composition API, a model such as Claude or GPT-4 can do that conversion in seconds with a very high level of accuracy. The same applies to migrations from CommonJS to ES Modules, from callbacks to async/await, or from JavaScript classes to React functional components.

The trick is in the prompts. It is not enough to say "convert this to Vue 3". You need to give it context:

```
You are a Vue.js expert. I have the following Vue 2 component that uses the Options API.
Convert it to Vue 3 with the Composition API using <script setup>.
Keep the business logic exactly the same.
If there is any Vue 2 API that doesn't exist in Vue 3, tell me explicitly with a comment.
[component code]
```

### Translating deprecated APIs

One of the biggest pains of migrations is manually searching for each deprecated API and finding its modern equivalent. An LLM can analyse your code and point out exactly what needs to change, with references to the current documentation.

### Generating tests for migrated code

After migrating a component, how do you know it works the same as before? If you don't have tests, AI can generate them based on the expected behaviour of the original component. This gives you a safety net to validate that the migration didn't break anything.

### Automatic documentation

Many legacy projects have no documentation. AI can read the code and generate documentation that explains what each module does, what its dependencies are, and which edge cases it handles.

## Recommended workflow for AI-assisted migrations

I have developed a workflow that works well on medium and large projects. It is not perfect, but it significantly reduces time and errors.

### Phase 1: AI audit

Before touching a single line of code, ask the AI to analyse your project. Give it the `package.json`, the main configuration files and some representative source files. Ask it:
- Which obsolete APIs or patterns do you detect?
- Which dependencies carry the highest compatibility risk?
- Is there any anti-pattern I should clean up before migrating?

This initial audit gives you a very valuable overview and helps you prioritise the work.

### Phase 2: Migration by module

Don't try to migrate the whole project at once. Split the project into logical modules (authentication, UI components, business logic, etc.) and migrate one at a time. For each module:

1. Ask the AI to analyse the module's dependencies
2. Generate tests of the current behaviour (before migrating)
3. Use the AI to do the syntax conversion
4. Run the tests to verify nothing broke
5. Do a manual review of the generated code

### Phase 3: Validation and human review

This step is the most important and the one most people skip. The AI can make subtle mistakes. Always review the code it generates, especially critical business logic. LLMs are very good with common patterns, but they can fail with code that has very specific behaviour or poorly documented dependencies.

### Phase 4: Regression tests

Before declaring the migration complete, run a full battery of tests, including end-to-end tests if you have them. If you don't, it is the moment to create them (with AI help, of course).

## Limitations of AI in migrations

AI is not magic and has important limitations you need to know about.

**It doesn't understand the business context**: an LLM can see that a function does X, but it doesn't know why it does X instead of Y. If the "why" matters for the migration, you need a human to explain it.

**It can hallucinate APIs**: LLMs sometimes invent methods or properties that don't exist in the new version. Always verify against the official documentation.

**Context has limits**: in very large projects you cannot give the AI all the code at once. You will have to be smart about which context you provide at each moment.

**It cannot run code**: AI cannot test whether the code it generates actually works. That verification always requires a human or a CI/CD system.

## Case study: Vue 2 → Vue 3

A few months ago I migrated a personal project from Vue 2 to Vue 3. The project had around 40 components, Vuex for global state and Vue Router for navigation. The manual process would easily have taken two weeks. With Claude's help, I finished it in four days.

The process went like this:

First, I asked Claude to analyse the `package.json` and the configuration files for Vuex and Vue Router. It gave me a clear list of the changes needed in the configuration before touching the components.

Then, for each component, I used a prompt template I created specifically for Vue 2 → Vue 3:

```
Convert this Vue 2 component to Vue 3. Rules:
- Use <script setup> with the Composition API
- Replace this.$store with useStore() from Vuex 4
- Replace this.$router with useRouter() from Vue Router 4
- If you use the |date filter, replace it with a computed function
- Keep the template exactly the same unless it has to change
- At the end of the file, list any problems you could not solve automatically
```

The result was very good. Roughly 85% of the components were converted without manual intervention. The remaining 15% had project-specific patterns that the AI could not solve on its own, but it at least pointed out exactly what needed attention.

## Conclusion

Web project migrations will remain complex, but LLMs are making them significantly more manageable. The key is to use them as accelerators of your work, not as substitutes for your technical judgement. Use them for mechanical, repetitive work (syntax conversion, test generation, documentation) and save your energy for decisions that require business context and technical judgement.

The next time you face a migration, don't tackle it alone. Bring the AI along, but always remember who is ultimately responsible for the code that reaches production.
