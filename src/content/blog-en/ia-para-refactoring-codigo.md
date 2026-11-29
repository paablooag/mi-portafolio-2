---
title: "AI for refactoring: how to improve legacy code with LLMs"
description: "Learn to use Claude and GPT to refactor legacy code with effective prompts, real before/after examples and how to verify that nothing breaks."
pubDate: 2025-03-15
author: "Pablo Alcalde García"
tags: ["ai", "refactoring", "code", "llm", "quality"]
draft: false
---

Legacy code is like that room in your house you've been meaning to tidy for years. You know there are useful things in there, but the mess is so big that every time you go in, you close the door and say "I'll do it another day". Refactoring is the process of tidying that room without throwing away anything useful, and it is one of the most important and least glamorous jobs in software development. Today I'll tell you how LLMs are changing the way we approach it.

## What refactoring is and why it matters

Refactoring is the process of modifying code to improve its internal structure without changing its external behaviour. You don't add features, you don't fix bugs (at least not directly). You only clean up, reorganise and simplify.

Martin Fowler, who popularised the term in his book of the same name, defines it as "the process of changing a software system in such a way that it does not alter the external behaviour of the code yet improves its internal structure".

Why is it so important? Because code that is hard to read is also hard to maintain, hard to extend and hard to debug. The technical debt that builds up in badly structured code is one of the main reasons projects become slow, expensive and error-prone over time.

### The problem with manual refactoring

Manual refactoring is tedious for several reasons:

**It is repetitive**: many code quality problems follow predictable patterns. Functions that are too long, variables with cryptic names, duplicated code, nested conditions that are hard to follow. Identifying and fixing them one by one is mechanical work that consumes hours.

**It is risky**: changing code that works always carries the risk of breaking something. Without good test coverage, refactoring can be dangerous.

**It is unmotivating**: it is hard to justify spending time on refactoring when there are new features to build or bugs to fix. The code works, so why touch it?

LLMs don't eliminate all these problems, but they can significantly reduce the effort of the first and make the other two more manageable.

## How to use Claude and GPT to refactor

### Basic principle: be specific in your prompts

The most common mistake when using AI for refactoring is giving vague prompts such as "improve this code" or "make it cleaner". The LLMs will generate something, but it may not be what you need.

Effective refactoring prompts have these characteristics:
- They specify the problem you want to solve
- They give context about the environment (language, framework, version)
- They state constraints (don't change the names of public functions, keep the same API)
- They ask for explanations of the changes made

### Effective prompts by type of refactoring

**For functions that are too long:**
```
I have the following function in JavaScript. It is over 80 lines and does too many things at once.
Refactor it by extracting responsibilities into smaller, well-named functions.
Keep exactly the same external behaviour.
Briefly explain what each new function you create does.
[code]
```

**For duplicated code:**
```
In this file I have code that repeats with small variations in three places.
Identify the common pattern and extract a reusable function or class that removes the duplication.
The result must be shorter than the original and easier to maintain.
[code]
```

**For complex conditions:**
```
The following function has deeply nested conditionals that are very hard to read.
Refactor it using early returns, guard clauses, or extracting the conditions into functions with descriptive names.
The behaviour must be identical to the original.
[code]
```

**For poorly descriptive names:**
```
The following code uses variable and function names that don't describe their purpose well.
Rename everything so the code is self-explanatory, following modern JavaScript conventions.
Keep the names of the functions that form part of the public API (the exported ones).
[code]
```

## Real examples: before and after

Nothing beats seeing refactoring in action with real code.

### Example 1: a function that is too long

**Before:**
```javascript
function processUserData(users) {
  const result = [];
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    if (u.age >= 18 && u.email && u.email.includes('@')) {
      let n = u.firstName + ' ' + u.lastName;
      if (u.role === 'admin') {
        n = '[ADMIN] ' + n;
      }
      const obj = {
        id: u.id,
        name: n,
        email: u.email.toLowerCase(),
        isActive: u.lastLogin ?
          (new Date() - new Date(u.lastLogin)) < 30 * 24 * 60 * 60 * 1000 :
          false
      };
      result.push(obj);
    }
  }
  return result;
}
```

**After (with Claude's help):**
```javascript
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

function isValidUser(user) {
  return user.age >= 18 && user.email?.includes('@');
}

function formatDisplayName(user) {
  const fullName = `${user.firstName} ${user.lastName}`;
  return user.role === 'admin' ? `[ADMIN] ${fullName}` : fullName;
}

function isRecentlyActive(lastLogin) {
  if (!lastLogin) return false;
  return (Date.now() - new Date(lastLogin).getTime()) < THIRTY_DAYS_MS;
}

function normalizeUser(user) {
  return {
    id: user.id,
    name: formatDisplayName(user),
    email: user.email.toLowerCase(),
    isActive: isRecentlyActive(user.lastLogin)
  };
}

function processUserData(users) {
  return users.filter(isValidUser).map(normalizeUser);
}
```

The refactored code does exactly the same thing, but each function has a clear responsibility, the names are descriptive, and the code is much easier to test and maintain.

### Example 2: nested conditions

**Before:**
```javascript
function getDiscount(user, product) {
  let discount = 0;
  if (user) {
    if (user.isPremium) {
      if (product.category === 'electronics') {
        discount = 0.15;
      } else {
        if (product.price > 100) {
          discount = 0.10;
        } else {
          discount = 0.05;
        }
      }
    } else {
      if (product.isOnSale) {
        discount = 0.03;
      }
    }
  }
  return discount;
}
```

**After:**
```javascript
function getDiscount(user, product) {
  if (!user) return 0;
  if (!user.isPremium) return product.isOnSale ? 0.03 : 0;
  if (product.category === 'electronics') return 0.15;
  return product.price > 100 ? 0.10 : 0.05;
}
```

Four lines instead of twenty, with the same logic and much more readable.

## How to verify that the refactoring breaks nothing

This is the most critical step and the one most people skip.

### The golden rule: tests first

Before refactoring any code, you need tests that verify the current behaviour. If you don't have them, create them (AI can help with this too). Tests are your safety net.

```
I have the following function. Without changing its implementation, write exhaustive tests
in Vitest that cover all the use cases you can identify, including edge cases.
[original function code]
```

### Step-by-step verification strategy

1. **Write tests that cover the current behaviour** before touching the code
2. **Do the refactoring** with AI help
3. **Run the tests** to verify they still pass
4. **Review the changes manually** to understand what was modified
5. **Consider additional edge cases** that the tests may not cover

### Ask the AI to explain the changes

A well-prompted LLM doesn't just do the refactoring, it explains what changed and why. This explanation is very valuable for review:

```
Refactor the following code and at the end, provide a list of all the changes made
and the reasoning behind each important design decision.
```

## Integrating with your testing workflow

Refactoring and tests are inseparable. I recommend this workflow:

### Step 1: Current coverage

Before starting, measure the current test coverage. If it is low, add tests before refactoring.

### Step 2: Incremental refactoring

Don't refactor everything at once. Change one file or even one function, run the tests, and continue only if they pass.

### Step 3: Regression tests

After each refactoring session, run the full test suite, not just the tests for the file you modified.

### Step 4: Code review

Even if you used AI, the refactored code must go through a human code review. LLMs can introduce patterns that are technically correct but don't follow the project's conventions.

## Limitations of AI refactoring

**Context matters a lot**: the AI sees the code you give it, but doesn't know the project's context. Sometimes an "ugly" name is deliberate because it maps to a term in the business domain.

**It can over-refactor**: LLMs sometimes create too many abstractions. More functions don't always mean better code. Check whether the extractions really add clarity.

**It doesn't know your conventions**: if your team has specific naming or structure conventions, state them explicitly in the prompt.

**Performance can change**: a refactoring can make code more readable but less efficient. On critical performance paths, measure before and after.

## Conclusion

AI-assisted refactoring is one of the most productive applications of LLMs in daily development. It doesn't replace your technical judgement, but it can make the mechanical work of refactoring much faster and less painful.

The key lies in three things: specific prompts, rigorous verification with tests, and human review of the result. With that combination, you can turn hard-to-maintain legacy code into something your future team will thank you for.

Start small. Choose a function or a file you know needs cleaning, write tests that cover its behaviour, and use AI to refactor it. You'll be surprised how quickly code quality can improve when you have the right tools.
