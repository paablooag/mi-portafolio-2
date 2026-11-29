---
title: "How to prepare for a technical programming interview without dying trying"
description: "A complete guide to preparing for technical interviews: types of tests, resources, a two-week study plan and the right mindset to get through them."
pubDate: 2025-02-14
author: "Pablo Alcalde García"
tags: ["interviews", "career", "programming", "advice", "jobs"]
draft: false
---

Technical interviews have a reputation for being one of the most stressful experiences in a developer's career. And rightly so: you are asked to demonstrate in 45 minutes what you have spent years learning, with someone watching you, while trying not to forget how a `for` loop works. I have been through dozens of these interviews, both as a candidate and helping others prepare, and in this post I want to share everything I know so that you arrive with confidence and real preparation.

## The types of technical interviews

Not all technical interviews are the same. Before preparing, you need to know what to expect. Depending on the company and the role, the process may include one or several of these stages:

### Initial technical screening

It is usually a short 30-45 minute call with a technical recruiter or a junior engineer. The goal is to check that you have the basic level your CV claims. They tend to ask conceptual questions about the stack you work with, perhaps a small coding problem, or ask you to explain one of your projects.

It is not usually eliminatory by itself if you do well, but doing badly does close the door. The key here is having the fundamental concepts clear and being able to talk fluently about your previous projects.

### Live coding

The test that causes the most panic. An engineer shares their screen with you and you have to solve a coding problem in real time. It can be on a platform such as CoderPad or directly in a shared editor.

What they evaluate is not so much whether you reach the perfect solution in the minimum time, but how you think, how you communicate your reasoning and how you structure your code. Talk while you code. Explain what you are thinking. If you don't know something, say so and reason out loud.

### Take-home test

You are given a brief and a deadline (usually between 3 and 7 days) to deliver a project or solution. It carries less pressure than live coding, but the quality bar goes up considerably: clean, documented code, with tests where applicable and a professional structure is expected.

The most common mistake is not reading the brief carefully and delivering something that doesn't meet the requirements. Read it twice, ask about anything you don't understand, and deliver before the deadline with time to review.

### System design

More frequent in mid-level and senior interviews. You are asked to design the architecture of a system at a high level: "Design Twitter", "How would you build the backend of a booking system?", and so on.

Here they assess your ability to think about scalability, databases, APIs, caches, message queues and trade-offs between different approaches. If you are going for junior positions they probably won't ask you this, but it is worth understanding the basic concepts.

## How to prepare for each type

### For the screening

- Review the fundamentals of your main stack (if you are frontend with React, review hooks, the virtual DOM and state management)
- Prepare a clear story for each project on your CV: what it did, which technologies you used, what your contribution was and what the result was
- Practise talking about yourself out loud. It sounds odd, but it makes an enormous difference

### For live coding

- Practise on platforms such as LeetCode, HackerRank or Codewars at least 3-4 times a week in the weeks before
- Start with easy and medium levels and don't jump to hard until the medium ones feel comfortable
- Practise out loud, at home. It's uncomfortable, but it is how you automate the habit of communicating while you code

### For the take-home test

- Set up a clean project structure from the start
- Write a complete README that explains how to run the project, what decisions you made and why
- Include at least basic tests even if they don't explicitly ask for them. Show that you write production-quality code

### For system design

- Study the most common patterns: SQL vs NoSQL databases, Redis caching, CDNs, load balancers, message queues
- Practise with resources such as the "System Design Primer" on GitHub (it's free and excellent)
- Learn to ask questions before designing: "How many users do we expect?", "What SLA do we need?", "Are there budget constraints?"

## Resources that really work

**For algorithms and data structures:**
- LeetCode: the industry standard. The "Top Interview Questions" section is a good starting point
- NeetCode.io: organises LeetCode problems by pattern and has explanatory videos. Highly recommended
- Codewars: more gamified and fun, good for practising regularly without burning out

**For system design:**
- "System Design Interview" by Alex Xu (book, very thorough)
- The ByteByteGo YouTube channel (by the same author)
- GitHub: "system-design-primer"

**For theoretical concepts:**
- MDN Web Docs for everything web-related
- "JavaScript: The Good Parts" for a solid JS foundation
- The official documentation of the frameworks you use

## Study plan for the two weeks before

If you have an interview in two weeks, here is a realistic plan:

**Week 1:**
- Days 1-2: Review arrays, strings and hash maps on LeetCode (easy problems)
- Days 3-4: Review theoretical concepts of your stack (closures, async, etc.)
- Days 5-7: 2-3 medium-level problems a day + review of your CV projects

**Week 2:**
- Days 8-9: Practise a full mock interview (use Pramp.com, which pairs candidates with each other)
- Days 10-11: Review the concepts that slip in the mocks
- Days 12-13: Take a break from algorithms and focus on the company: research what they build, which stack they use, which problems they solve
- Day 14 (the day before): Rest. Sleep well. Don't try to learn anything new the night before

## The right mindset: the most underrated part

All of the above is technique. But there is something more important than technique: the mindset you bring into the interview.

**Treat it as a conversation, not an exam.** The interview is not an interrogation where you are being judged: it is a conversation between professionals to see whether you can work together. The interviewer also wants you to do well; if it goes well for you, it goes well for them.

**Silence is your enemy.** When you don't know something, say what you do know. If you can't recall the exact answer to a question, reason out loud: "I don't remember the exact name, but I know this works this way because...". Show how you think, not just what you know.

**Don't pretend to know what you don't.** If you don't know something, say so naturally. Experienced interviewers spot bluffing immediately, and that destroys trust much more than admitting a gap in knowledge.

**A rejected interview is not the end of the world.** I have failed interviews at companies I really wanted to join. I used them as learning: I identified what was failing me, worked on it and tried again. Many companies let you reapply after 6-12 months.

**You are evaluating the company too.** Prepare questions for the interviewer about the team, the technologies, the current challenges and the culture. This shows real interest and gives you valuable information for deciding whether you would accept an offer.

## Conclusion

Preparing for a technical interview is a process that takes time and consistent practice. There is no perfect shortcut, but there are strategies that maximise your chances: knowing the format, practising in a targeted way, using the right resources and going in with the right mindset.

The good news is that every interview you do makes you a better candidate for the next one. The preparation process itself makes you a better developer. So even if you don't get the job you wanted, it is never wasted time.

Start today. Open LeetCode, solve an easy problem and start building the habit. In two weeks you will notice the difference.
