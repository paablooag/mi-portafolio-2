---
title: "How to use AI to document projects nobody documented"
description: "A practical guide to documenting legacy projects with AI: READMEs, docstrings, Mermaid diagrams, API documentation and how to write an effective CLAUDE.md."
pubDate: 2025-10-15
author: "Pablo Alcalde García"
tags: ["ai", "documentation", "projects", "llm", "productivity", "legacy-code"]
draft: false
---

There is a type of project every developer knows: the one that works, nobody fully understands it, and the documentation consists of a two-line README that says "see the code". Sometimes you inherit it from another team. Sometimes you are the one who built it two years ago and no longer remember why you did things that way. In both cases, documenting that project is work nobody wants to do, but everybody needs.

LLMs have changed this equation noticeably. Not because documenting is now fun, but because the cost of generating documentation has dropped drastically. In this article I explain how to use AI to turn an undocumented project into something your future team will thank you for.

## The problem with undocumented projects

Before talking about solutions, it is worth understanding exactly how much damage a lack of documentation does.

### The cost of onboarding

When a new developer joins an undocumented project, they need weeks to understand what the system does, how it is organised and why certain decisions were made. That time is a real cost: hours of a senior developer explaining things that should be written down, bugs caused by misunderstandings about how something works, and design decisions that get repeated because there is no record of why one alternative was chosen.

### The cost of maintenance

When something fails in production at 3 in the morning, and the person fixing it doesn't understand the code, the problem gets solved in the fastest possible way rather than the right way. This accumulates technical debt.

### The psychological cost

Undocumented code breeds uncertainty. Nobody wants to touch a module they don't understand. This creates areas of the project that become "sacred" because everyone is afraid of breaking them.

## How to use LLMs to generate documentation

The key to documenting with AI is to be strategic: don't try to document everything at once. Prioritise the most critical and least understood modules, and advance incrementally.

### Generating READMEs

The README is the first thing anyone who arrives at your project sees. A good README answers: what does this project do, how do I install it, how do I use it, how do I contribute?

You can ask the AI to generate the README if you give it the right context:

```
Analyse the following information about the project and generate a professional README.md.

Project: [name]
Short description: [what it does]
Tech stack: [list of technologies]
File structure: [show the directory structure]
Scripts in package.json: [paste the contents]
Main configuration file: [show the file]

The README must include:
1. A clear description in 2-3 sentences
2. Prerequisites (Node versions, system dependencies, etc.)
3. Step-by-step installation
4. How to run in development
5. How to run the tests
6. The project structure explained
7. Required environment variables (if any)
8. How to deploy (if relevant)

Tone: technical and direct. No marketing or filler.
```

### Generating docstrings and JSDoc

For undocumented functions and classes, the flow is simple: give it the code and ask it to generate the documentation.

```
Generate JSDoc documentation for all the exported functions in the following file.
Don't document private functions (prefix _) unless their logic is not obvious.

For each function:
- @description: what it does (not how it does it)
- @param: each parameter with its TypeScript type and description
- @returns: type and description of the return value
- @throws: which exceptions it can throw and when
- @example: a real usage example with realistic data

If the function has non-obvious behaviour or important edge cases,
add a note in the description.

[file code]
```

### Comments on complex code

For algorithms or business logic that are hard to understand:

```
The following code has complex logic.
Add comments that explain:
1. What the general purpose of the block is
2. Why this approach was chosen (if it is not obvious)
3. Which invariants are maintained
4. Which edge cases this specific code handles

Don't comment what is obvious from reading the code.
Comment the "why", not the "what".

[complex code]
```

## Architecture diagrams with Mermaid

One of the most powerful uses of AI for documentation is generating architecture diagrams in Mermaid format. Mermaid is a diagram description language that renders in markdown (GitHub, Notion and many others support it natively).

### Application flow diagram

```
Analyse the following routing and middleware code and generate a Mermaid diagram
showing the flow of an HTTP request through the system.

Include:
- Entry point (client)
- Middleware applied
- Routes and their handlers
- Services each handler calls
- Database or external services

[routes and middleware code]
```

The result might look like this:

```mermaid
flowchart TD
    A[HTTP Client] --> B[Express App]
    B --> C{Auth Middleware}
    C -->|Not authenticated| D[401 Unauthorized]
    C -->|Authenticated| E{Router}
    E -->|GET /users| F[UserController.list]
    E -->|POST /users| G[UserController.create]
    F --> H[UserService]
    G --> H
    H --> I[(PostgreSQL)]
```

### Entity-relationship diagram

```
Analyse the following models/schemas and generate a Mermaid ER
(Entity Relationship Diagram) showing the relationships between entities.

[database models or schemas]
```

### Module dependency diagram

```
Analyse the imports of the following set of files and generate a Mermaid diagram
showing the dependencies between modules. Group the modules by layer (api, services,
repositories, utils, etc.).

[list of files with their imports]
```

## API documentation

If your project exposes a REST or GraphQL API, the AI can generate structured documentation from the endpoint code.

### For REST APIs without Swagger/OpenAPI

```
Analyse the following Express/Fastify endpoints and generate documentation in
OpenAPI 3.0 format (YAML).

For each endpoint include:
- HTTP method and route
- Description of what it does
- Parameters (path, query, body) with types and whether they are required
- Possible responses (200, 400, 401, 404, 500) with example bodies
- Whether it requires authentication

[endpoint code]
```

### For markdown documentation

If you prefer markdown documentation rather than a formal spec:

```
Generate markdown API documentation for the following endpoints.

Format for each endpoint:
### POST /api/users
**Description**: Creates a new user in the system.

**Required headers**:
- Authorization: Bearer {token}

**Body**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | Unique user email |

**Responses**:
- 201: User created successfully
- 400: Invalid input data
- 409: Email already exists

**Example**:
[example request and response]

[endpoint code]
```

## How to structure a good CLAUDE.md / AGENTS.md

The `CLAUDE.md` (for Claude Code) or `AGENTS.md` (for other AI agents) is perhaps the most valuable document you can create for a project. It not only documents the project for humans; it tells the AI how to work with it effectively.

### Recommended structure for CLAUDE.md

```markdown
# Project name

## Description
One or two sentences explaining what the project does and for whom.

## Business context
Why this project exists. What problem it solves. Who the users are.
This context is crucial for the AI to make decisions consistent with the project's goals.

## Tech stack
- **Runtime**: Node.js 20 / Python 3.11
- **Framework**: Express 4.x / FastAPI
- **Database**: PostgreSQL 15 with Prisma ORM
- **Tests**: Vitest + @testing-library/vue
- **Deploy**: Docker + AWS ECS

## Project structure
src/
  api/          - REST endpoints organised by resource
  services/     - Business logic (no HTTP dependencies)
  repositories/ - Database access (Prisma only, no raw SQL)
  utils/        - Pure utility functions (no side effects)
  types/        - Shared TypeScript types

## Important conventions
- **Naming**: PascalCase for classes, camelCase for functions and variables
- **Errors**: use AppError with a code and message, don't throw generic Error
- **Async**: always async/await, never callbacks or .then()
- **Types**: don't use `any`. If you need a flexible type, use `unknown` and validate
- **Imports**: absolute paths from src/ using the @/ alias

## What NOT to do
- Don't add business logic in controllers (it belongs in services)
- Don't write direct SQL queries (use the ORM)
- Don't expose password or token fields in responses
- Don't use var (only const and let)
- Don't commit directly to main

## Useful commands
npm run dev        # Development server with hot reload
npm run test       # Unit tests
npm run test:e2e   # Integration tests (requires DB)
npm run db:migrate # Run pending migrations
npm run db:seed    # Populate with test data

## Important design decisions
- **Why Prisma**: we chose Prisma over TypeORM for its automatic type safety.
  Prisma schemas are the source of truth for the data model.
- **Why not microservices**: the project started as a monolith and the team is small.
  The layered architecture allows extracting services if needed.
- **Authentication**: stateless JWT. Refresh tokens are stored in Redis.
  We don't use server sessions.

## Risk areas
- The payments module (src/services/payment.ts) uses a legacy library with no types.
  It has its own tests but requires careful manual review.
- The tax calculation functions are complex and domain-specific.
  Always check with the business team before changing them.
```

The AI that generates this for you can produce a first version, but you need to complete it with the knowledge only you have: the design decisions, the risk areas and the business context.

```
Analyse the code of this project and generate a CLAUDE.md that serves as context
for an AI agent working on the code.

Include what you can infer from the code about:
1. Tech stack (analyse package.json and config files)
2. Project structure and the purpose of each directory
3. Code patterns used consistently
4. Naming and style conventions
5. Available commands (from package.json)

Mark with [COMPLETE MANUALLY] the fields that require business-context knowledge
you cannot infer from the code.

[package.json, config files, directory structure]
```

## Real example: documenting a legacy project

Let me show you how I tackled the documentation of a two-year-old Node.js project with no documentation.

### Step 1: Initial audit

I asked Claude to analyse the project and give me a report of what there was:

```
Analyse the following Node.js project structure and give me a report on:
1. What type of application it is (API, CLI, worker, etc.)
2. The main tech stack
3. Entry points of the code
4. Main modules and their apparent purpose
5. What is documented and what isn't
6. Priority of what to document first (by impact)
```

### Step 2: Layer-by-layer documentation

I started with the outermost layer (API endpoints) and moved inwards:

1. **Main README**: generated with AI, completed by hand with business context
2. **API documentation**: generated automatically from the endpoints
3. **JSDoc in services**: the most important business-logic layer
4. **Comments on complex code**: non-obvious algorithms and business rules
5. **CLAUDE.md**: so future AI agents understand the project

### Step 3: Diagrams

I generated three diagrams:
- Authentication flow (the most complex and least documented)
- ER diagram of the database
- Dependencies between services

### Result

In two days of work (half the time of the usual process), the project had:
- A complete README with installation and usage instructions
- Documentation for the 23 API endpoints
- JSDoc on the 8 main services
- 3 diagrams in the README
- A CLAUDE.md for AI agent context

The time saved compared with doing it manually was estimated at 60-70%. The time that is not saved is the time that requires knowledge only you have: the business context, the design decisions and the warnings about risky modules.

## Keeping documentation up to date

The eternal problem with documentation is that it goes stale. With AI, you can build documentation updates into your workflow:

**When opening a PR with significant changes**, add as part of the process:

```
Review this diff and update the affected documentation:
- JSDoc of the modified functions
- README if any public API or installation process changed
- CLAUDE.md if conventions or project structure changed

[diff]
```

**As a CI/CD step** (more advanced), you can run a script that detects functions without JSDoc and fails the build, forcing documentation before merge.

## Conclusion

Documenting legacy projects is one of the most valuable and least glamorous jobs in software development. AI doesn't do it perfectly, but it reduces the time and effort to the point where there is no excuse not to do it.

The workflow is clear: use AI to generate drafts of the README, JSDoc, comments and diagrams; add the business context and design decisions that the AI can't infer yourself; and create a CLAUDE.md so future AI agents (and human developers) understand the project from day one.

Start today. Choose the most critical and least documented module in your project, and spend two hours documenting it with AI help. The future team, which includes your future self in six months, will thank you.
