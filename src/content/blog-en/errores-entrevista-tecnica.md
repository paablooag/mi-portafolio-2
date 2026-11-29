---
title: "7 mistakes that make you fail a technical interview (and how to avoid them)"
description: "The 7 most common mistakes developers make in technical interviews, with real examples and concrete strategies to avoid each one."
pubDate: 2025-06-15
author: "Pablo Alcalde García"
tags: ["interviews", "mistakes", "advice", "career", "programming"]
draft: false
---

I have seen technical interviews that should have gone well and didn't. I have seen candidates with enough knowledge for the role walk out without an offer because they made avoidable mistakes. And I have made them myself in my time. In this article I'm going to be direct about the 7 mistakes I have seen ruin a technical interview most often, with concrete examples and, most importantly, how to avoid them.

The good news: none of these mistakes has to do with not knowing how to program. They are mistakes of behaviour, communication and preparation. They can be corrected.

---

## Mistake 1: Not asking for clarification before starting

**The scenario:** The interviewer presents the problem. The candidate nods and starts writing code immediately. Three minutes later, the interviewer says: "Ah, I should have mentioned it, but the inputs will always be positive integers." The candidate has been handling negative and float cases that weren't needed.

This is the most common mistake and also the most costly in terms of time. Asking for clarification before coding is not a sign of weakness or of not having understood the problem. It is exactly what a professional developer does in real work.

**The clarifying questions you should always ask:**
- What kind of data can the function/component receive?
- Can the input be empty or null? What should it return in that case?
- Are there performance constraints I should take into account?
- Can I assume the input will always be valid or should I validate it?
- Is there a target time complexity?

These questions take two minutes and save you from building in the wrong direction.

**How to avoid it:** Before any interview, practise the habit of asking at least three clarifying questions before touching the keyboard. Do it in your LeetCode practice sessions too, even if only mentally: "what am I assuming here? What would I ask if someone were in front of me?"

---

## Mistake 2: Total silence during live coding

**The scenario:** The interviewer presents a problem. The candidate starts thinking... and thinking... and thinking in silence for a full 5 minutes. The interviewer doesn't know whether the candidate is having a brilliant insight or is completely lost.

Total silence in live coding is one of the worst possible mistakes. The purpose of the test is precisely to see how you think, not just the final result. If you don't verbalise your process, the interviewer has no information to evaluate you.

Silence also creates tension for both sides. Interviewers don't enjoy sitting and watching someone who says nothing. A flowing conversation, even if the candidate doesn't reach the perfect solution, makes the experience much more positive for both parties.

**How to avoid it:** Practise out loud, alone. Solve practice problems as if you were explaining them to someone. Some scaffolding phrases you can use to get started if you don't know how to begin verbalising:
- "I'm going to start by understanding the problem with a concrete example..."
- "My first idea is to use X data structure because..."
- "I'm wondering whether I should use an iterative or recursive approach here..."
- "Something doesn't quite fit. Let me think out loud for a moment..."

---

## Mistake 3: Giving up too quickly or panicking visibly

**The scenario:** The candidate gets stuck at some point in the problem. Instead of using strategies to get unstuck, they freeze, start apologising repeatedly ("sorry, I just can't remember", "I'm really nervous", "normally I'd know this"), or say outright "I don't know how to continue" and wait.

Giving up quickly or panicking visibly is an important red flag for interviewers. In real work, developers constantly face problems they can't solve immediately. What distinguishes good ones is that they have a methodology for getting unstuck: they break the problem down, look for similar patterns, try concrete examples, ask for help in an articulate way.

**How to avoid it:**

When you get stuck, you have several strategies:

- Go back to concrete examples. Trace the problem by hand with a small input.
- Simplify the problem. "Could I solve the simplest possible case first?"
- Think about brute force. "What would be the most obvious solution even if it's inefficient?"
- Verbalise the block. "I'm torn between two approaches. The first would be X, the second Y. I think X might not work because... could you give me a hint about whether I'm heading in the right direction?"

And about nerves: they are normal and interviewers know it. But apologising repeatedly doesn't help; on the contrary, it draws attention to the nervousness. Breathe, keep going, and if nerves affect you a lot, practise more mock interviews to normalise them.

---

## Mistake 4: Not testing the solution before declaring it finished

**The scenario:** The candidate writes their solution, looks at it for a moment and says "done, I think it's fine". The interviewer says "can you try it with the example we had?". The candidate tries it and there is an obvious bug they would have found in 30 seconds if they had traced the code.

Declaring a solution finished without having tested it is exactly what developers who create bugs in production do. No interviewer wants to hire that person.

**How to avoid it:** Before saying "done", mentally (or on paper) run your code with:
- The example from the brief
- An edge case: empty array, empty string, negative number, the smallest possible, the largest possible
- A case that intuitively seems like it could fail

If the platform lets you run code, run it. There is no excuse not to. And while you do it, comment on what you're checking: "I'm going to verify with the empty array edge case... good, it returns 0 as expected. Now with the example from the brief..."

---

## Mistake 5: Unreadable or messy code

**The scenario:** The candidate solves the problem, but the code is full of variables called `x`, `temp`, `arr2`, `flag`, with 50-line functions with no structure, no comments where they would be useful and business logic mixed with presentation logic.

Code that works but is unreadable is, in a professional environment, almost as bad as code that doesn't work. Code is read many more times than it is written. Interviewers know this and evaluate code quality, not just correctness.

**How to avoid it:**

- Give descriptive names to all variables: `leftPointer` instead of `i`, `currentSum` instead of `temp`, `isValid` instead of `flag`
- Extract functions when a section of code does something independent and meaningful on its own
- If you use a trick or a non-obvious optimisation, add a brief comment explaining why
- Keep functions short. If a function is longer than 20-25 lines, it should probably be split

In practice, interview code doesn't have to be production-ready, but it must show that you know what production-ready code would look like.

---

## Mistake 6: Not knowing your own projects well

**The scenario:** The interviewer sees on the CV "I developed a task management application with React and Node.js" and asks: "How did you handle authentication in that project?" The candidate stammers: "Well... I used JWT... I think with a library... I don't remember exactly how I set it up."

This is devastating. If you put something on your CV, you must be able to talk about it in depth. Your personal project is yours: you were the one who made the technical decisions, chose the tools, solved the problems. If you can't talk about it clearly, it creates enormous distrust.

The questions about your own projects you should prepare for:

- Why did you choose that specific technology for this problem?
- What was the hardest thing to implement?
- How do you handle X (authentication, state, communication with the API)?
- What would you change if you did it again?
- What are the project's current limitations?

**How to avoid it:** Before any interview, thoroughly review all the projects you mention on your CV. Read your own code. If there are parts you don't remember well, re-read them until you understand them. If there is something you implemented by copying from a tutorial without fully understanding it, either remove it from the CV or study it until you can explain it.

---

## Mistake 7: Lying or inflating your CV

**The scenario:** The candidate writes "4 years of experience with React" when in reality they have used it on 3 small projects in the last year. Or writes "experience with TypeScript" when all they have done is install the transpiler in a project. In the interview, when the interviewers dig deeper, the answers don't match the declared level.

This is the most serious mistake on the list because it goes beyond technical incompetence: it enters the territory of dishonesty. And experienced interviewers detect discrepancies quickly.

Moreover, even if you get through the interview by lying, the problem doesn't go away: at work it will become apparent that your real level doesn't match the declared one, and that can lead to dismissal during the probation period or to working under enormous pressure trying to compensate.

**How to avoid it:** Be honest about your level. "I have basic experience with TypeScript: I have worked with static typing and basic generics, but not with the more advanced features" is a perfectly acceptable answer that shows you know your own limits. "I know TypeScript" when you don't know it well is not.

Companies hire juniors for a reason: they understand there will be things to learn. Be honest about where you are, show willingness to learn, and let them evaluate you for what you really know.

---

## The common pattern behind these mistakes

If you look at the 7 mistakes, they all have a common denominator: lack of preparation and poor management of pressure. None of them is a problem of intelligence or lack of technical knowledge. They are behavioural mistakes that can be corrected with deliberate practice.

The solution is to train the process, not just the knowledge. Do mock interviews. Practise out loud. Review your projects before the interview. Learn to ask the right questions. And when the real interview comes, trust the preparation you have done.

Mistakes in interviews are inevitable, especially at the beginning. What matters is that every time you fail an interview, you identify exactly what went wrong and work specifically on that before the next one. That is how you improve.
