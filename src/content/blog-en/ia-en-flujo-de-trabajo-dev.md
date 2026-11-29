---
title: "How to integrate AI into your daily workflow as a developer"
description: "A practical guide to bringing AI into your development workflow without depending on it: what to delegate, what not to, and how to measure the impact on productivity."
pubDate: 2025-08-25
author: "Pablo Alcalde García"
tags: ["ai", "productivity", "workflow", "tools", "developers"]
draft: false
---

When I started using AI intensively in my work as a developer, I made the mistake almost everyone makes: I tried to use it for everything. The result was frustrating. Some jobs improved enormously, but others got worse because I was losing time correcting incorrect AI output that I would have done better myself.

Over time I learned which tasks to delegate and which not to, how to structure the work so the AI is more effective, and how to measure whether I am really being more productive or just have the feeling of being so. In this article I share what I have learned.

## The fundamental principle: AI as an accelerator, not a substitute

AI does not replace technical judgement, domain experience or architectural understanding. What it can do is drastically accelerate mechanical work, repetitive work, and work where the quality of the draft matters less than the speed of iteration.

If you let AI make design decisions without supervision, you will accumulate technical debt. If you use it to speed up the implementation of decisions you have already made, you will multiply your productivity.

The formula that works is: **you make the decisions, the AI executes them**.

## Recommended workflow by phase

### Phase 1: Planning

Planning is where your judgement has the most value and where AI has the most limitations. However, it can be useful as a sounding board.

**What works with AI in planning:**

Using the model as an intelligent "rubber duck". Describe the problem you want to solve and ask it to ask you questions to clarify the requirements. This forces you to think about details that get overlooked when you plan alone.

```
I'm going to implement a JWT authentication system for this API.
Before I start, ask me questions that help me think about the requirements
and edge cases I might be missing. Don't give me solutions yet,
just questions.
```

It is also useful for comparing technical options:

```
I need to choose between implementing search with:
A) Elasticsearch
B) Algolia
C) PostgreSQL full-text search

My project has: 50,000 documents, free-text search and filters,
a limited budget, a small team.

Compare the three options for my specific case with real pros and cons,
not generic ones.
```

**What does NOT work well with AI in planning:**

Asking it to design the complete architecture of the system. The result will be generic and won't reflect your project's specific constraints (team, legacy code, budget, time). Architecture requires your judgement.

### Phase 2: Implementation

This is where AI has the biggest positive impact. Implementation contains a lot of mechanical work: writing repetitive code, creating TypeScript types, implementing validations, writing data-access logic.

**Delegate to AI:**

- Generation of boilerplate code (components, services, types)
- Implementation of functions once you know what they must do
- Converting logic described in pseudocode into real code
- Implementing well-known algorithms (don't invent them yourself)

**Don't delegate to AI:**

- Decisions about your module's public API (names, structure)
- Decisions about error handling in critical flows
- Integration with external security or payment services
- Anything that affects the privacy or security of data

**Recommended implementation flow:**

1. Define the module's API yourself (what functions it exports, what parameters they receive)
2. Write the TypeScript types yourself, or ask the AI to generate them from your definition
3. Ask the AI to implement the functions according to the types and the specification
4. Review the implementation before accepting it
5. Run the tests

### Phase 3: Review and code review

AI-assisted code review is underrated. An LLM can review your code consistently, without getting tired, and with a very broad knowledge of patterns.

**Use it for:**

- A first pass of review before asking a colleague for review
- Looking for security problems in code that handles sensitive data
- Verifying that the project's conventions are followed
- Identifying code that may fail on edge cases

**The self-review prompt I use:**

```
Act as a senior developer doing a code review of this change.
I am the author of the code, so you know the context.
Specifically look for:
1. Bugs I may have missed
2. Unhandled edge cases
3. Obvious performance problems
4. Code that is more complex than it needs to be

Be direct and specific. If something is fine, say so.
If there are problems, describe exactly where and how to fix them.

[code or diff]
```

### Phase 4: Tests

Tests are probably the area where AI offers the best return on investment. The work of writing tests is mechanical: thinking of cases, writing the describe/it boilerplate, setting up mocks.

**Recommended flow for tests:**

1. Implement the function or component
2. Ask the AI to generate exhaustive tests
3. Review the generated tests with a critical eye (can they fail? do they cover the real cases?)
4. Add the cases the AI didn't identify
5. Run them and verify they all pass

This flow can give you 80%+ coverage in a fraction of the time it would take to do it manually.

### Phase 5: Documentation

Documentation is the work almost nobody does well, because it is tedious and doesn't have the immediate reward of making something new work.

**AI is excellent for:**

- JSDoc and docstrings for existing functions
- READMEs for modules or libraries
- Explanatory comments on complex code
- API documentation (if you give it the types and the behaviour)

**The flow that works:**

Don't document while you implement. Implement, and once the module is complete and the tests pass, ask the AI to generate the documentation. It is faster, and the documentation is more accurate because the code already exists in its final form.

## What to delegate to AI and what not to: the definitive guide

### Always delegate

- Boilerplate and repetitive code
- Generation of unit tests
- Syntax conversion (API migrations, pattern updates)
- Documentation of existing code
- Debugging of known error messages
- Implementation of standard algorithms
- Generation of test data or fixtures

### Delegate with supervision

- Implementation of new features (review before committing)
- Refactoring of complex code
- Resolving hard bugs (verify the solution before accepting it)
- Code review (complements, does not replace, human review)
- API design (use AI as a second opinion, not as the designer)

### Don't delegate

- System architecture decisions
- Data model design
- Security and privacy decisions
- Anything that requires deep business context
- Evaluation of external providers or services
- Prioritisation and technical roadmap decisions

## Tools by development phase

Not all AI tools are equal for every task:

### For implementation and refactoring
**Cursor** or **GitHub Copilot** integrated into the IDE. Direct integration removes the friction of copying and pasting code.

### For complex tasks that require deep reasoning
**Claude Code** in the terminal or **Claude.ai** in the browser. Claude's long context and reasoning ability are superior for tasks that require understanding complex architectures.

### For quick questions and information lookup
**GitHub Copilot Chat** or **Claude.ai**. For "how does X work?" or "what is the difference between A and B?", chat tools are perfect.

### For PR review and documentation
**Claude Code** or any LLM with long context. Code review requires seeing the complete change in context.

## How to measure the impact on productivity

This is the part that is most often ignored. Are you really more productive, or do you only feel that you are?

### Metrics I can track

**Implementation speed**: how long does a feature similar to previous ones take? If the answer is "less", AI is helping. If it's "the same or more", review how you are using it.

**Test coverage**: if you used to have 40% coverage and now have 75%, AI is contributing.

**Time spent debugging**: do you solve bugs faster? Or do you spend the same time correcting AI code as you used to spend fixing normal bugs?

**Code review quality**: do you receive fewer review comments after doing the AI self-review?

### Warning signs

**You are "piloting" the AI instead of programming**: if you spend more time guiding the AI than thinking about the problem, you may be over-delegating.

**The code it generates needs many corrections**: if you correct 50% of the code the AI generates, it might be faster to write it yourself.

**You don't understand the code you commit**: if you can't explain why the generated code works, you have a comprehension problem that the AI is masking.

**Your learning curve has stalled**: if you have been using AI for months and don't feel you are improving as a developer, you may be using it to avoid difficult learning.

## The human factor: don't lose touch with the code

The most underestimated risk of using AI intensively is the atrophy of skills. If you always ask the AI to write the algorithms, eventually you will be less able to write them yourself. If you always delegate debugging, you lose the ability to read errors.

My recommendation: keep areas where you deliberately don't use AI. For me, those are architecture decisions and the initial debugging of new bugs. I try to understand the problem myself first before asking the AI for help. This keeps the skills active and makes me better at using AI (I understand better what to look for when I ask for help).

## Conclusion

Integrating AI into your workflow is not a one-day change. It is a process of experimentation, adjustment and refinement. In the first few weeks you will be less productive while you learn what works and what doesn't. After that, if you find the right balance, the difference can be 2-3x in implementation speed for certain types of work.

The key is to stay in control: you decide what gets built and how it is structured, the AI executes it faster. Never let the AI make the important decisions; use your technical judgement to supervise, correct and improve what it generates.

With that balance, AI is the most powerful tool to reach software development in decades. Use it well.
