---
title: "Prompt Engineering: the definitive guide for developers"
description: "Learn the most effective prompt engineering techniques to get better results from LLMs in your development projects."
pubDate: 2025-03-12
author: "Pablo Alcalde García"
tags: ["prompt-engineering", "ai", "llm", "productivity"]
draft: false
---

Prompt engineering is now as valuable a skill for a developer as knowing how to write good SQL queries or design a clean API. It's not magic or intuition: it's a discipline with concrete techniques that make the difference between a mediocre answer and one that saves you hours of work.

## What is Prompt Engineering?

Prompt engineering is the art and science of phrasing instructions for language models so that they produce useful, accurate and coherent results. A bad prompt can give you a generic or wrong answer. A good prompt can save you hours of work.

## Fundamentals: how LLMs think

Before learning techniques, it helps to understand how models process your input:

- **LLMs predict tokens**, they don't "think". They generate the most likely continuation given the context.
- **Context is everything**. The more relevant context you give, the better the answer.
- **They have no memory** between conversations (unless you use explicit memory systems).
- **They are sensitive to format**. The structure of your prompt influences the structure of the answer.

## Essential techniques

### 1. Role Prompting

Assigning a specific role to the model dramatically improves the quality of specialised answers.

**Without a role:**
```
Review this JavaScript code and tell me if there are any problems.
```

**With a role:**
```
You are a senior developer specialised in JavaScript with 10 years of experience.
Review this code as if you were doing a production code review.
Identify: bugs, performance problems, bad practices and suggest improvements.
```

### 2. Few-Shot Prompting

Providing 2-3 examples of the expected input/output format guides the model very effectively.

```
Convert these function descriptions to camelCase names:

Input: "gets the user by id"
Output: getUserById

Input: "calculates the total price with discount"
Output: calculateTotalPriceWithDiscount

Input: "validates the email format"
Output:
```

### 3. Chain of Thought

For complex problems, asking the model to "think step by step" significantly improves accuracy.

```
Analyse the following bug and solve it. Think step by step:
1. What should the code do?
2. What is it currently doing?
3. Where is the discrepancy?
4. What is the solution?
```

### 4. Structured Output

Specifying the exact output format you need saves you from parsing free text.

```
Analyse this component and return a JSON with this exact format:
{
  "issues": [{"severity": "high|medium|low", "description": "...", "fix": "..."}],
  "overall_quality": "poor|fair|good|excellent"
}
```

### 5. Contextual Priming

Giving context about the project before asking specific questions.

```
Project context:
- Framework: Nuxt 3 with TypeScript
- State: Pinia
- Testing: Vitest + Vue Test Utils
- Naming convention: kebab-case for files, PascalCase for components

Given this context, create a composable to manage authentication...
```

## Advanced techniques

### Prompt Chaining

Split complex tasks into chained steps where the output of one is the input of the next:

1. "Analyse this legacy code and list all the functions"
2. "For each function, describe what it does in one line"
3. "Now refactor following SOLID principles"

### Self-Consistency

For important decisions, ask for several options and then have the model evaluate them:

```
Generate 3 different ways to implement this caching system.
For each option: implementation, pros and cons.
Finally, recommend the best one for a project with 10,000 concurrent users.
```

## Common mistakes to avoid

### Prompts that are too vague
❌ "Improve this code"
✅ "Refactor this function to improve readability, reduce cyclomatic complexity and add error handling. Keep the same functionality."

### Not specifying constraints
❌ "Write a sorting function"
✅ "Write a sorting function in TypeScript for arrays of objects, with no external libraries, O(n log n) complexity and immutable (doesn't mutate the original array)"

### Asking for too much in a single prompt
Split big tasks. A prompt asking to "refactor the whole application, add tests and documentation" will give mediocre results on everything.

## Templates I use every day

### For code review
```
Act as a senior developer doing a code review.
Analyse the following code considering:
- Correctness (bugs, edge cases)
- Performance (complexity, expensive operations)
- Security (injections, data exposure)
- Maintainability (readability, coupling)

For each problem: description, severity (high/medium/low) and a concrete solution.
```

### For debugging
```
I'm a developer working on [framework/technology].
I have the following error: [error message]
The relevant code is: [code]
What I expect it to do: [expected behaviour]
What it is doing: [current behaviour]

Analyse the problem and provide the solution step by step.
```

### For test generation
```
Write unit tests with Vitest for the following function.
Cover: normal cases, edge cases, invalid inputs and error cases.
Follow the AAA pattern (Arrange, Act, Assert) and use descriptive names.
```

## Measuring the quality of your prompts

A good prompt should:
1. **Be reproducible**: give similar results across multiple runs
2. **Be specific**: no ambiguity about what is expected
3. **Include relevant context**: without unnecessary information
4. **Specify the output format**: when the format matters
5. **Have a role assigned**: for specialised tasks

## Conclusion

Prompt engineering is not a mysterious skill reserved for AI researchers. It is a practical skill with an immediate return on productivity.

Start by applying role prompting and few-shot prompting in your day-to-day tasks. Once you master those, add chain of thought for complex problems and structured output when you need to process results programmatically.

The key is iterative practice: write a prompt, evaluate the result, improve the prompt. Over time you develop an intuition for what works.
