---
title: "Claude Code: the complete guide for developers who want to multiply their productivity"
description: "A complete Claude Code guide: installation, configuration, main commands, advanced use cases and how to create an effective CLAUDE.md for your project."
pubDate: 2025-05-08
author: "Pablo Alcalde García"
tags: ["claude-code", "ai", "anthropic", "productivity", "tools"]
draft: false
---

Claude Code is Anthropic's command-line tool that turns Claude into a development agent able to read, write and modify your code autonomously. It is not a simple programming chatbot; it is an assistant that can run commands, run tests, navigate your codebase and complete complex tasks from start to finish. In this guide I'll cover everything you need to know to start using it and get the most out of it.

## What exactly is Claude Code?

Claude Code is not a plugin for your favourite editor. It is a CLI (Command Line Interface) that runs in your terminal, has access to your file system and your runtime environment, and can interact with tools such as git, npm or any other command you have available.

The key difference from other AI tools for programming is **autonomy**. When you ask Claude Code to implement a feature, it doesn't show you the code for you to copy; it goes directly to the relevant files, modifies them, runs the tests to verify it works and reports the result. It's like having a very capable junior developer who works while you supervise.

It is built on Anthropic's Claude models (mainly Claude Sonnet and Opus), which stand out for their deep reasoning ability, their honesty when they don't understand something and the quality of the code they produce.

## Installation and setup

### Prerequisites

- Node.js 18 or higher
- An Anthropic account with API access
- Your Anthropic API key

### Installation

```bash
npm install -g @anthropic-ai/claude-code
```

Verify the installation was successful:

```bash
claude --version
```

### Setting up the API key

Claude Code needs your API key to authenticate with Anthropic's servers. The recommended way is to set it as an environment variable:

```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

So you don't have to set it in every session, add it to your `.bashrc`, `.zshrc` or your shell's config file.

Alternatively, you can run `claude` and it will ask for the API key on first launch.

### First run

Navigate to your project directory and run:

```bash
cd my-project
claude
```

A chat interface will open in the terminal. You can start asking questions about the code or ask it to perform tasks.

## Main commands and modes

### Interactive mode (default)

When you run `claude` without arguments, you enter interactive mode. Here you can hold a continuous conversation, the agent keeps the context of the previous conversation, and you can refer to earlier files and changes.

### Single-task mode

For specific tasks without a conversation:

```bash
claude "explain what the calculateTax function in src/utils/tax.js does"
```

```bash
claude "add unit tests for the authentication module"
```

### File review mode

You can pass specific files for it to analyse:

```bash
claude --file src/components/Header.vue "refactor this component to use the Composition API"
```

### Useful internal commands

Inside the interactive session, you have special commands:

- `/help` - shows all available commands
- `/clear` - clears the current conversation context
- `/cost` - shows the accumulated cost of the session
- `/exit` - closes Claude Code

## Main use cases

### Refactoring legacy code

This is probably the use case where Claude Code shines most. You can ask it to analyse a whole file or module and refactor it:

```
Analyse the file src/services/userService.js.
Identify code quality problems and refactor it to improve:
- Readability
- Error handling
- Testability

After refactoring, run the existing tests to verify nothing broke.
```

Claude Code will read the file, make the changes, run the tests, and if something fails, try to fix it.

### Debugging hard errors

For bugs that have had you searching for hours:

```
I have an error that appears intermittently in production:
"TypeError: Cannot read properties of undefined (reading 'userId')"
The stack trace points to src/middleware/auth.js line 45.
Analyse the middleware and related files, identify all the ways
userId could be undefined, and propose the most robust solution.
```

### Generating and updating tests

```
Review the module src/utils/validators.js and generate exhaustive tests in Vitest.
Make sure you cover:
- Normal cases with valid data
- Edge cases (empty strings, null, undefined)
- Cases with invalid data that must fail validation
Run the tests after creating them to verify they pass.
```

### Dependency migrations

```
The project uses axios version 0.x. I need to migrate to the native fetch of the Web API.
Analyse all the files that use axios, plan the migration and make the changes
file by file. Verify the tests pass after each change.
```

### Automatic documentation

```
Generate JSDoc for all the exported functions in src/utils/ that don't have documentation.
Include @param, @returns, @throws where relevant, and a usage example for each function.
```

### Component generation

```
Create a Vue 3 component with <script setup> for a contact form.
It must include:
- Fields: name, email, message
- Validation with Vee-Validate
- Loading and error state handling
- Accessibility (labels, aria-describedby)
- Unit tests with Vitest
Follow the conventions of the existing components in src/components/
```

## Advanced tips to maximise productivity

### Tip 1: Give context before asking for tasks

Before asking it to make important changes, give it an orientation tour:

```
Read the files in src/ and get familiar with the project architecture.
Pay particular attention to how state is organised, how errors are handled
and which naming conventions are used. Then confirm you have understood it.
```

### Tip 2: Ask for planning before execution

For complex tasks, ask it to plan before acting:

```
I need to add JWT authentication to the project. Before making any change,
analyse the existing code and give me a detailed plan of which files you will create or modify
and in what order. Wait for my approval before implementing.
```

### Tip 3: Split big tasks

Claude Code works best with well-defined tasks. Instead of asking "refactor the whole project", split it into steps:

```
Step 1: Refactor only the authentication module
Step 2: Once approved, refactor the users module
Step 3: Update the tests for both modules
```

### Tip 4: Ask for explicit verification

Always ask it to run tests or checks:

```
After each change, run the related tests and report whether they pass or fail.
If they fail, fix them before continuing with the next change.
```

### Tip 5: Ask it to explain its reasoning

You can ask it to explain its reasoning:

```
Before making any change, explain in detail what you are going to do and why.
Include the alternatives you considered and why you chose this approach.
```

## How to create an effective CLAUDE.md

The `CLAUDE.md` file at the root of your project is like the instruction manual Claude Code reads at the start of every session. It is the difference between a generic assistant and one that knows your project in depth.

### Recommended structure

```markdown
# Project name

## Description
A short description of the project and its purpose.

## Tech stack
- Framework: Vue 3 with Composition API
- Build tool: Vite
- Tests: Vitest + Testing Library
- State: Pinia
- Styles: Tailwind CSS

## Project structure
src/
  components/ - Reusable Vue components
  views/ - Pages/routes
  stores/ - Pinia stores
  services/ - Business logic and API calls
  utils/ - Utility functions

## Important conventions
- Components use PascalCase
- Utility functions use camelCase
- Tests live in __tests__/ next to the files they test
- We use TypeScript strict mode
- We don't use any; if necessary, use unknown and validate

## Useful commands
- npm run dev - development server
- npm run test - run tests
- npm run test:coverage - tests with coverage
- npm run build - production build

## What NOT to do
- Don't use the Options API in new components (Composition API only)
- Don't use axios (we use native fetch)
- Don't import directly from node_modules in components (use services)
```

A well-written CLAUDE.md saves dozens of corrections and ensures the generated code follows the project's conventions from the very first moment.

## Limitations you should know about

**Cost can accumulate**: Claude Code uses Anthropic API credits. Monitor your usage with `/cost` regularly, especially if you work on large projects.

**Context has limits**: in very large projects it can't load all the code into memory. You need to be selective about which files you give it to analyse in each session.

**It can't test visual interfaces**: it can run automated tests, but it can't "see" whether a user interface looks good. For that you need additional tools.

**Hallucinations exist**: although Claude is one of the most accurate models, it can make mistakes, especially with specific APIs from recent versions. Always verify critical changes.

**It requires supervision**: Claude Code is not a replacement for the developer. It needs supervision, especially for changes affecting critical business logic or security.

## Conclusion

Claude Code represents a qualitative leap in how developers can use AI. It is not a code autocompleter; it is an agent that can plan, execute, verify and correct its own work. Used properly, it can multiply your productivity in refactoring, debugging, test generation and migrations.

The learning curve lies mainly in learning to give effective instructions and to structure tasks so the AI can complete them successfully. Invest time in creating a good CLAUDE.md for each project and in perfecting your prompting, and you'll see significant results very quickly.

Start with small, well-defined tasks, review the work it generates, and gradually entrust it with more complex tasks as you understand its capabilities and limitations in the context of your project.
