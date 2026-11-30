---
title: "Hiring an AI engineer: freelance vs agency vs in-house team"
description: "How to decide between hiring a freelance AI engineer, an agency or building in-house talent: criteria, key questions, red flags and how to start with a pilot."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Applied AI", "Hiring", "Business", "Freelance", "Strategy"]
draft: false
---

Your company wants to bring in AI and someone has to build it. The decision of **who to hand it to** (a freelancer, an agency or an in-house team) shapes the cost, the speed and, above all, whether the project reaches production. There is no universal answer, but there are clear criteria. A transparency note: I am an AI engineer and I work both for a company and on my own projects, so I declare my bias; I try to keep the criteria useful even if you decide **not** to hire me.

## The three models

| | Freelance | Agency / consultancy | In-house team |
|---|---|---|---|
| **Speed to start** | Fast | Medium | Slow (selection and onboarding) |
| **Short-term cost** | Moderate, flexible | Higher | High and fixed |
| **Long-term cost** | Depends on usage | High if continuous | Efficient if the work is constant |
| **Profile coverage** | One or a few | Full team (design, data, QA…) | Whoever you hire |
| **Knowledge that stays** | Only if documented | Only if transferred | **Stays in the company** |
| **Dependency risk** | Medium | Medium-high | Low |
| **Ideal for** | Pilots, MVPs, reinforcement | Large projects with several disciplines | An AI product central to your business |

## When each one fits

### Freelance

- You have a **specific, bounded problem** (automating a process, an assistant over your documentation, an integration).
- You want to **validate** an idea before committing a team.
- You need a **one-off senior profile** to design the architecture or unblock your team.

### Agency

- The project needs **many disciplines at once** (design, data, development, compliance, support).
- You want **a single contractual owner** and the ability to scale fast.

### In-house team

- AI is **a core part of the product** and will evolve for years.
- You handle **very sensitive data** and want full control.
- You have **enough continuous work** to justify the salary.

Many companies combine: **a freelancer for the pilot** → if it works, they **hire or train** someone internally with the help of whoever built it.

## Before hiring: define the problem

The biggest cause of failure isn't technical, it's a fuzzy goal. Before talking to anyone, answer in writing:

1. What process or decision do you want to improve and **how do you measure it today**?
2. What concrete improvement would justify the investment? (time saved, errors avoided, sales)
3. What **data** do you have and who can access it?
4. What constraints are there (**privacy**, regulation, regulated sectors)?
5. Who on your team will **own** the project?

## Questions to ask any candidate

1. **What have you taken to production?** (not just demos). What failed and how did you solve it?
2. **How will you measure that it works?** They should talk about [evaluation](/en/blog/evals-llm-produccion), not "it will look good".
3. **How do you manage costs?** ([caching](/en/blog/prompt-caching-ahorrar-costes), suitable models, [how much implementing AI costs](/en/blog/cuanto-cuesta-ia-empresa))
4. **How do you handle privacy and security?** ([LLM security](/en/blog/seguridad-llm-prompt-injection), local models where appropriate)
5. **What happens when you finish?** Documentation, knowledge transfer and ownership of the code.
6. **When would you tell me I DON'T need AI?** A good answer is a sign of honesty.

## Red flags

- Promises **guaranteed** results or improvement figures without knowing your data.
- Talks only about **trendy models and tools**, not your business problem.
- **Doesn't ask** about your data, your users or how you will measure success.
- Proposes an **autonomous agent** for something that would be a simple workflow ([when NOT to use an agent](/en/blog/agentes-de-ia-guia-practica)).
- Doesn't talk about the system's **evaluation, errors or limits**.
- Leaves you **dependent**: no documentation, no access to repositories or infrastructure.

## How to start with a pilot (recommended)

A well-designed pilot reduces risk and generates evidence:

1. **Small scope**: one process, a few weeks.
2. **A metric defined in advance**: what "it worked" means.
3. **Real data** and a test set with your own cases.
4. **Human review** of the results at the start.
5. **Clear deliverables**: code, documentation and a report with what was measured.
6. **A decision afterwards**: scale, adjust or stop. Stopping in time is also a good result.

## What a good engagement should include

- Scope and measurable **acceptance criteria**.
- **Ownership** of code and data.
- **Confidentiality** and handling of personal data (GDPR).
- Documentation and **handover**.
- A **maintenance** plan and who monitors the system afterwards.

## Profiles: not all "AI engineers" are the same

Distinguish between someone who **integrates models into products** (a software engineer with AI), someone who **trains models** (ML engineer), someone who **analyses data** (data scientist) and someone who builds complete **web applications**. I explained it in detail in [what an AI Software Engineer does](/en/blog/que-hace-un-ai-software-engineer) and in the [checklist for hiring a full-stack developer with AI skills](/en/blog/checklist-contratar-desarrollador-fullstack-ia). For many companies, what they need is the first.

## Conclusion

Choose a **freelancer** to validate quickly and with focus, an **agency** when the scope demands many disciplines, and an **in-house team** when AI is the heart of your product. Whichever you choose, define the problem first, demand measurement and make sure the knowledge **stays with you**.

I work as an AI Software Engineer integrating LLMs into real systems (automation with local models, backend with FastAPI, frontend with Astro and Nuxt). If you want to discuss your case, no commitment, [ask me for a call](/en#contacto).
