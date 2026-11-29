---
title: "Live coding: how to show your best self in a live test"
description: "Learn what interviewers really evaluate in a live coding session, how to structure your solution, communicate while you code and what to do when you get stuck."
pubDate: 2025-03-28
author: "Pablo Alcalde García"
tags: ["interviews", "live-coding", "advice", "programming"]
draft: false
---

Live coding is the test that causes the most anxiety among developers looking for a job. The idea of coding with someone looking over your shoulder, even remotely, sets off every nerve. I have been on both sides of this: as a candidate, with that feeling of your mind going blank at the worst possible moment, and also sitting in on interviews as an evaluator. In this article I want to share what I know from both perspectives.

The most important thing I can tell you upfront: live coding is not about reaching the perfect solution in the minimum time. It is about showing how you think.

## What interviewers really evaluate

Before talking about techniques, you need to understand what the person evaluating you is looking at. And you might be surprised to learn that in most companies with good hiring processes, the final solution matters less than you think.

What does matter:

**How you structure the problem.** Do you read the brief calmly? Do you ask questions before writing the first line? Do you identify the edge cases? A candidate who rushes into coding without properly understanding the problem raises concern, because that is exactly how developers who create bugs in production work.

**How you communicate your reasoning.** If you think in silence, the interviewer doesn't know whether you are reaching something brilliant or have completely lost your way. Continuous communication is what turns a code test into a conversation between professionals.

**How you react to obstacles.** Everyone gets stuck. The difference between a good and a poor candidate is not who never gets stuck, but who has strategies to get unstuck and keeps their composure while doing it.

**Code quality.** Descriptive variable names, functions with clear responsibilities, readable code. You don't have to write perfect production code under pressure, but you must show that you know what that code would look like.

## Before writing a single line: the understanding phase

Seventy percent of candidates skip this step, and it is the most important one. When you are given the problem, don't start typing. First:

**Read the full brief in silence.** Don't rush to read it aloud. Read calmly and understand what they are asking.

**Ask clarifying questions.** For example:
- What kind of data can the function receive? Only integers, or also floats?
- Can the array be empty? What should it return in that case?
- Are there performance constraints I should take into account?
- Can the strings contain special characters?

These questions show that you think about the edges of the problem, which is exactly what a good developer does.

**Verbalise your understanding.** Before coding, say out loud: "So what I need to do is receive an array of integers and return the pair of numbers that add up to the target. Is that right?" This confirms you have understood correctly and shows the interviewer that you have the problem clear.

**Write a couple of examples by hand.** If the platform allows it, write a couple of input/output cases in comments. This helps you understand the problem and helps the interviewer follow your reasoning.

## The structure of the solution: from brute force to optimised

A pattern that works very well is the following:

**Step 1: Brute-force solution.** Explain the most obvious solution even if it is inefficient. "The naive solution would be two nested loops, with O(n²) complexity. Do you want me to start with that, or go straight to the optimised solution?"

This gesture shows that you know algorithmic complexity and that you know there are alternatives. It also gives you time to think about the better solution while you code the simple one.

**Step 2: Optimisation.** Once you have something that works, think about how to improve it. Use more efficient data structures: a HashMap/Set often reduces O(n²) to O(n).

**Step 3: Edge cases.** Before declaring you've finished, think about special cases: empty array, a single element, all equal values, negative numbers, integer overflow.

## How to communicate while you code

Talking while you code feels unnatural at first. Practice solves this. Here are some phrases you can use as a guide:

- "I'll use a HashMap here because I need O(1) access..."
- "This loop goes through the array once, so the complexity is O(n)..."
- "Hmm, I need to be careful here with the case where the array is empty..."
- "I'm going to name this variable `complement` so it's clear what it represents..."
- "Let me try the example I wrote earlier to check whether my logic is correct..."

You don't have to comment on every line. Speak at the decision points: when you choose a data structure, when you identify an edge case, when you move from one part of the problem to another.

## What to do when you get stuck

It happens. It happens to the best. The key is how you handle it.

**Don't panic silently.** If you have been staring at the screen in silence for more than 30 seconds, something is going wrong. Talk.

**Verbalise the block.** "Hmm, at this point I'm not sure which data structure is best. I'm thinking between a Set and a Map..." Sometimes simply verbalising it unlocks you.

**Ask for a hint.** It isn't embarrassing. Say: "I think I'm attacking this from the wrong angle. Could you give me a hint or confirm whether I'm on the right track?" A good interviewer will help you. And asking for help in an articulate way is itself a valued skill.

**Go back to the examples.** If you get lost in abstraction, return to the concrete case. Trace the code by hand with the example you wrote at the beginning. This often restarts your thinking.

**Ask whether you can change approach.** "I think the path I'm taking isn't working. Would it be OK if I tried another way?"

## Common tools and platforms

It is important to get familiar with the platforms before the interview day. The most common are:

**CoderPad:** very popular in technical interviews. A browser editor with real-time code execution. It supports many languages.

**HackerRank:** used by many large companies. It has its own evaluation system with automatic test cases.

**CodeSandbox / StackBlitz:** for more frontend-oriented tests where you are asked to build a component or a small application.

**LeetCode (interview mode):** some companies run live coding directly in LeetCode using problems from the platform.

**Google Docs or a simple shared text editor:** smaller companies sometimes prefer this, precisely to evaluate how you write code without the help of an IDE.

The practical recommendation is to practise without autocompletion or a linter. Many platforms don't have them, and getting stuck because you can't remember an Array method is a detail you can avoid.

## How to practise effectively

Live coding practice has to be as close to reality as possible.

**Practise out loud, alone.** I know it sounds odd, but it is the most effective way to automate the habit of communicating while you code. Solve a LeetCode problem out loud as if you were explaining it to someone.

**Use Pramp or Interviewing.io.** These platforms pair candidates for mock interviews with each other. Being the interviewer also teaches a lot: you see the mistakes others make and internalise them.

**Record yourself.** Painful but revealing. Recording your screen and audio while you solve a problem shows you how much time you spend in silence, whether your explanations make sense and how you handle getting stuck.

**Do practice sprints.** Instead of doing one problem a day passively, spend 45 minutes straight on a problem with a timer running, as if it were the real interview. Limited time changes the dynamic completely.

## Interview day: details that matter

- Make sure you have a good internet connection and that your microphone works well
- Have water to hand. Talking a lot makes you thirsty
- Close all the tabs you don't need and silence notifications
- If it's in your local editor, set up a clean profile without extensions that could distract you
- Arrive (or connect) 5 minutes early to solve last-minute technical problems

## Conclusion

Live coding is a skill that gets trained, just like the code itself. The difference between a candidate who does it well and one who doesn't is rarely intelligence or knowledge: it is deliberate practice and the right mindset.

Remember: the interviewer doesn't want you to fail. They want you to do well, because that means they have found someone who can work on their team. Treat it as a collaboration, communicate constantly and when you get stuck, breathe and ask for help.

Every live coding interview you do, even if it doesn't go perfectly, prepares you better for the next one.
