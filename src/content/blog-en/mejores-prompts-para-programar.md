---
title: "The best prompts for programming in 2025: a tested collection"
description: "A collection of tested prompts for debugging, refactoring, tests, documentation, code review and code migration. With tips to improve results."
pubDate: 2025-07-20
author: "Pablo Alcalde García"
tags: ["ai", "prompt-engineering", "productivity", "programming", "llm"]
draft: false
---

Using LLMs for programming every day for more than a year has given me something very valuable: a collection of prompts that really work. Not the ones that sound good on Twitter, but the ones I use in real work when I have a bug I don't understand, a component to refactor, or tests to generate. This is that collection.

Before getting into the prompts, there is a principle that ties everything together: **the quality of the AI's output is directly proportional to the quality and specificity of the input you give it**. A vague prompt produces generic code. A specific prompt, with context and clear constraints, produces code that really works in your project.

## Prompts for debugging

### The bug you don't understand

When you have an error and don't know where it comes from:

```
I have the following error in [language/framework]:

ERROR: [exact copy of the error and stack trace]

Context:
- This error occurs when [describe the user flow or the operation]
- It first appeared after [what you changed]
- The environment is [production/development/CI]

Here is the relevant code:
[code]

Analyse the error and explain:
1. What the most likely root cause is
2. Why it happens at this specific point
3. How to fix it
4. How to avoid this kind of error in the future
```

### The intermittent bug

The most frustrating ones. For bugs that don't always reproduce:

```
I have an intermittent bug. It doesn't always happen, which suggests a race condition,
a timing problem, or state that isn't being cleaned up correctly.

Symptoms:
[describe when it happens, frequency, what triggers it]

Code involved:
[code]

Analyse the possible causes of intermittent bugs in this code:
- Race conditions
- Shared mutable state
- Uncontrolled side effects
- Timing of asynchronous operations
- Uninitialised variables

For each possible cause, indicate how to verify it and how to fix it.
```

### Debugging with strategic logging

```
I need to understand the execution flow of the following function.
Add console.log (or the framework's logging [name]) at the strategic points
so I can trace exactly what values each variable has and in what order
the code runs. The logs must be descriptive, not just "here".

[code]
```

## Prompts for refactoring

### Refactoring a complex function

```
The following function in [language] does too many things and is hard to maintain.
Refactor it by applying the single responsibility principle.

Constraints:
- Keep the same public API (don't change the name or parameters of the main function)
- The behaviour must be identical
- Use the same code style as the rest of the file
- Name helper functions so that their purpose is obvious
- If you extract functions, briefly explain what each one does

[code]
```

### Removing duplicated code

```
In the following file/module there is code that repeats with small variations.
Identify the repeated patterns and extract a reusable abstraction.

Consider:
- If the variations are data, extract a function with parameters
- If the variations are behaviour, consider callbacks or the strategy pattern
- If there are 2 or fewer repetitions, it may not be worth abstracting

[code]
```

### Modernising legacy code

```
The following code is written in [ES5/jQuery/old style].
Modernise it to [ES2022/TypeScript/modern style] keeping the same behaviour.

Specific changes I want:
- var → const/let
- callbacks → async/await
- traditional functions → arrow functions where appropriate
- Object.assign → spread operator
- for loops → array methods (map, filter, reduce)

Do NOT change the module's public API.

[code]
```

## Prompts for test generation

### Complete unit tests

```
Write exhaustive unit tests for the following function using [Vitest/Jest].

The function does: [brief description of what it does]

I want you to cover:
1. The happy path with typical data
2. Boundary values (0, -1, empty arrays, empty strings)
3. Null and undefined values for each parameter
4. Error cases that must throw exceptions
5. [any domain-specific case that is relevant]

Use describe to group the tests and descriptive names in the format:
"should [expected result] when [condition]"

Don't use snapshots.

[code]
```

### Tests for UI components

```
Write tests for the following [Vue/React] component using
[Vitest + Testing Library].

I want tests that verify:
1. That the component renders without errors with the minimum props
2. That it shows the right content according to the props
3. That it responds to user interactions (clicks, inputs)
4. That it emits the right events with the right data
5. The loading and error states if they exist
6. Basic accessibility

Use semantic queries (getByRole, getByLabelText, getByText) instead of
getByTestId unless it is essential.

[component code]
```

### Mocks and stubs

```
I need to mock the following dependencies for the tests of [module]:

Dependencies to mock:
- [dependency 1]: I need it to [expected behaviour in tests]
- [dependency 2]: I need it to [expected behaviour in tests]

Framework: [Vitest/Jest]

Generate:
1. The necessary mocks with vi.mock() or jest.mock()
2. Realistic test data fixtures
3. An example test that uses the mocks correctly
```

## Prompts for documentation

### Automatic JSDoc or docstrings

```
Generate JSDoc documentation for all the exported functions in the following file.

For each function include:
- A one- or two-sentence description of what it does (not how it does it)
- @param for each parameter with type and description
- @returns with the type and description of the return value
- @throws if the function can throw exceptions
- @example with a real usage example

If any function is obvious and doesn't need documentation, say so in a comment.

[code]
```

### Module README

```
Generate a README.md for the following module/library.

The README must include:
- What does this module do in one sentence?
- Installation or import
- Public API (all exported functions/classes with their parameters)
- Usage examples for the most common cases
- Limitations or things it doesn't do

Tone: technical but accessible. Don't pad with marketing.

[module code]
```

### Comments for complex code

```
The following code has complex logic that needs explanation.
Add comments that explain the "why" (not the "what") of the
non-obvious decisions. Don't comment what is already obvious from variable names.

Focus on:
- Why this algorithm was chosen over the more obvious one
- What invariant is maintained and why it matters
- Why the order of operations matters
- What specific edge case this code handles

[code]
```

## Prompts for code review

### Pull request review

```
Act as a senior developer doing a code review of this diff.

Specifically look for:
1. Potential bugs or unhandled cases
2. Performance problems
3. Security problems (injection, XSS, data exposure)
4. Violations of SOLID principles or project patterns
5. Missing tests for the changes made
6. Code that could be simplified without losing clarity

Response format:
- For each problem: [CRITICAL/IMPORTANT/SUGGESTION] + description + how to fix it
- If there are no problems in a category, say so explicitly
- At the end, give an overall assessment of the change

[diff or code to review]
```

### Security analysis

```
Analyse the following code looking for security vulnerabilities.

Context: this code [handles authentication / processes user input / calls an API / etc.]

Look for:
- SQL, NoSQL or command injection
- XSS (Cross-Site Scripting)
- CSRF vulnerabilities
- Exposure of sensitive information in logs or errors
- Authentication or authorisation problems
- Dependencies with known vulnerabilities

For each vulnerability found:
- Describe the attack vector
- Indicate the potential impact
- Provide the corrected code

[code]
```

## Prompts for component generation

### Complete component with tests

```
Create a [Vue 3 with <script setup> / functional React] component for [description of the component].

Specifications:
- Props: [list the props with their types and whether they are required]
- Emits/callbacks: [list the events it must emit]
- Behaviour: [describe the interactivity]
- Styles: use [Tailwind/CSS Modules/styled-components] following the project's style

After the component, generate complete tests with [Vitest/Jest + Testing Library].

Follow the conventions of the existing code:
[show an existing component as a reference]
```

### API endpoint or service function

```
Create a service function in TypeScript for [description of the operation].

Requirements:
- Use fetch (not axios)
- Typed error handling (not just a generic try/catch)
- Full TypeScript typing (define the necessary types)
- Loading state handling
- Configurable timeout

The function must return an object with { data, error, loading } or a Result type.

Add tests for the function mocking fetch with vi.fn().
```

## Prompts for code migration

### Pre-migration analysis

```
I'm going to migrate this project from [source technology] to [target technology].

Before starting, analyse the code and give me:
1. A list of dependencies that will need an equivalent in the new technology
2. Code patterns that will have to change and how
3. Features that may have no direct equivalent
4. The recommended order for doing the migration
5. The main risks of the migration

Don't make any changes yet. Just the analysis.

[project structure and main files]
```

### Syntax conversion

```
Convert the following code from [Vue 2 Options API / jQuery / CommonJS / etc.]
to [Vue 3 Composition API / vanilla JS / ES Modules / etc.].

Strict rules:
- The behaviour must be IDENTICAL
- If something has no direct equivalent, create it manually and add a comment
- If you find code you can't convert with confidence, mark it with TODO and explain the problem
- At the end, list the changes you made and the ones that require manual review

[code]
```

## Tips to improve your results

### Always give the environment context

"Use TypeScript" is not the same as "use TypeScript 5.3 in strict mode with the following tsconfig". Specific context produces specific results.

### Ask it to explain its decisions

Add at the end of your prompt: "Briefly explain the most important design decisions you made". This lets you learn and detect problems in the reasoning.

### Use iterative review mode

For complex tasks, work in iterations:
1. Ask for a draft
2. Review it and point out the problems
3. Ask it to fix them
4. Repeat until it is right

### Set explicit constraints

AI without constraints tends to over-refactor or to make creative decisions that don't fit your project. Be explicit: "Don't use classes if the existing code uses functions", "Keep the same error-handling style as the existing code".

### Take advantage of the "expert role"

Starting the prompt with "Act as a senior developer specialised in [technology]" noticeably improves the quality of the output, especially for specialised code.

## Conclusion

Prompts are a skill that improves with practice. Start with the templates in this collection and adapt them to your specific context. Take note of which adjustments produce better results for your stack and your code style.

Most importantly: don't accept the first output blindly. The best results with LLMs come from iteration and critical review. The AI generates a very good draft; you turn it into production code.
