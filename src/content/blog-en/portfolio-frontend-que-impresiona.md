---
title: "The frontend portfolio that impresses recruiters: a practical guide"
description: "Which projects to include in your portfolio, how to present them with READMEs and demos, what to avoid, and practical advice on how a good portfolio can open doors."
pubDate: 2025-07-15
author: "Pablo Alcalde García"
tags: ["portfolio", "frontend", "career", "jobs", "github"]
draft: false
---

## Why your portfolio is your most powerful argument

Your CV says you can do something. Your portfolio shows that you actually do it. This difference seems simple, but in practice it has an enormous impact on hiring processes.

A technical recruiter reviewing applications for a frontend position may receive 100 CVs. Out of those 100, perhaps 80 say "Vue 3, TypeScript, CSS, REST APIs". To filter them, they need some signal of quality. The portfolio is that signal.

I have talked with recruiters and hiring managers about what they look for in frontend candidates' portfolios, and there are clear patterns between the portfolios that get interviews and those that don't. This article gathers those patterns.

## How many projects to include and which ones to choose

Quantity matters less than quality. A portfolio with 3 well-executed and well-presented projects is far more effective than one with 15 half-finished projects.

### The rule of 3-4 projects

For most developers with fewer than 5 years of experience, 3-4 projects is the ideal number. Enough to show breadth, without diluting attention on things that add no value.

### What types of projects to include

**One ambitious flagship project (1):** A project that shows you can build something real and complete. It doesn't have to be the next Airbnb, but it must have multiple views, state management, API interaction and be deployed. This is your "flagship project".

**Domain-specific projects (2-3):** Projects that demonstrate specific skills relevant to the type of work you are looking for. If you want to work in e-commerce, show something related. If you are interested in the fintech sector, a personal finance tool can be very relevant.

**Some open source or real utility (optional but valuable):** A Vue component you have published on npm, a small CLI tool, a contribution to an open-source project. This shows you can write code that other people can use.

### What to avoid including

- **Tutorial projects without changes:** If you cloned a project from a course and added nothing of your own, better not include it. Technical recruiters recognise the typical projects from popular courses.
- **Broken or undeployed projects:** If the demo doesn't work or the repo has errors in the console, it does more harm than good. Better leave it out.
- **Too many similar projects:** Three to-do lists don't demonstrate more than one well-made to-do list.
- **Five-year-old projects with outdated code:** If the code uses Vue 2 and the Options API without TypeScript and you know Vue 3, that project hurts your application.

## How to present projects: the difference is in the details

Code quality is important, but presentation is what turns a good project into a convincing application.

### The README: your project's cover letter

Each project's README is the first thing someone sees when they land in your repository. A well-written README can convince someone to dig into the code; a bad (or missing) one makes them leave immediately.

Structure of a good README for a portfolio project:

```markdown
# Project name

> One-sentence description explaining what it does and for whom.

[Live demo](https://your-demo.vercel.app) · [Repository](https://github.com/your-user/project)

## Screenshot

![Project screenshot](./screenshot.png)

## Main features

- Feature 1 with a short description
- Feature 2
- Feature 3

## Tech stack

- **Frontend**: Vue 3, TypeScript, Pinia
- **Styles**: Tailwind CSS
- **Testing**: Vitest, Vue Testing Library
- **Deploy**: Vercel

## Why I made these technical decisions

[1-2 paragraphs explaining the most relevant architecture decisions.
Why this framework? What interesting technical problem was there to solve?]

## How to run it locally

```bash
git clone https://github.com/user/project
cd project
npm install
npm run dev
```
```

What makes a README memorable is the section "Why I made these technical decisions". This is exactly what an interviewer will ask you about. Having written it in the README shows that you thought the project through and didn't just implement it.

### Clean code as an argument

The code in your portfolio repository will be read by technical people. It doesn't have to be perfect, but it must be readable and show good practices.

Things code reviewers look for:
- **Descriptive names**: variables, functions and components with names that explain their purpose
- **Well-organised components**: clear separation between logic and presentation
- **No dead code**: no `console.log`, no unused files, no commented-out code that never runs
- **Descriptive commits**: a clean git history shows you work in an organised way

### The demo: you need one

If your project has no working demo accessible at a URL, it practically doesn't exist for recruiters. Nobody is going to clone your repo and run it locally to see what it does.

The easiest options to deploy:
- **Vercel**: free for personal projects, automatic deploys from GitHub, perfect for frontend and Nuxt/Next.js projects
- **Netlify**: an alternative to Vercel, also free for personal use
- **Cloudflare Pages**: very fast, generous free plan
- **GitHub Pages**: free, but only for static sites without a backend

For projects with a backend, Railway or Render have free plans that let you deploy Node.js and databases.

## The ideal structure of a web portfolio

The portfolio itself, the website that presents it, also matters. It doesn't need to be extravagant, but it must be functional, fast and a reflection of your level.

### The essential sections

**Hero/Home:** Who you are, what you do, and a clear call to action (see projects, get in touch). Avoid generic texts such as "Passionate web developer". Be specific: "Frontend developer specialised in Vue and Nuxt, building fast and accessible interfaces."

**Projects:** The most important section. Each project with a screenshot/video, a short description, the technology stack, and links to the demo and the code. Order them from most to least impressive.

**About me:** Brief, personal and honest. How much experience you have, which technologies you work with, what kind of projects interest you. You can mention something personal that sets you apart.

**Skills:** A list of technologies, but without lying about your level. If you are junior with Vue, don't write "Vue Expert". Technical recruiters verify this.

**Contact:** Visible email, a LinkedIn link, a GitHub link. Make it easy to get in touch.

### What makes a web portfolio memorable

- **Performance:** A portfolio that loads slowly is a poor introduction for a frontend developer. Aim for 95+ on PageSpeed Insights.
- **Clean design:** You don't need to be a designer, but the site must look professional. A good design system (Tailwind, a Shadcn theme) can take you a long way.
- **Public source code:** Many portfolios have a public repository. If yours does, make sure the code is good: someone may look at it.

## GitHub profile README: the invisible CV

When someone visits your GitHub profile, the first thing they see is your profile README (if you have one set up). This is a Markdown space that appears on your profile's main page.

To create it, make a repository with the same name as your GitHub username (for example, `your-user/your-user`) and add a README.md.

### What to include in the profile README

```markdown
# Hi, I'm [Your Name] 👋

Frontend developer specialised in **Vue 3**, **Nuxt** and **TypeScript**.
Currently working at [company] / looking for new opportunities.

## Main stack

- **Frameworks**: Vue 3, Nuxt 4, Astro
- **Languages**: TypeScript, JavaScript, HTML5, CSS3
- **Styles**: Tailwind CSS, SCSS
- **Testing**: Vitest, Cypress
- **Other tools**: Git, Docker, Figma

## Featured projects

- [Project name](link) - Short description
- [Another project](link) - Short description

## Find me

[![LinkedIn](badge)](your-linkedin)
[![Portfolio](badge)](your-portfolio)
```

It doesn't need to be elaborate. What matters is that it is complete, up to date and reflects who you are as a developer.

## Keeping your portfolio up to date

A portfolio is not a document you make once and forget. The best strategies:

- **Update at least every 3 months:** Add new projects, update the technologies you use
- **Document projects while you build them:** It's much easier to write the README when the project is fresh in your mind
- **Remove outdated projects:** If a project no longer represents your current level, take it down
- **Ask for feedback:** Share your portfolio with other developers and ask for honest opinions

## Conclusion

A frontend portfolio that impresses is not the one with the most projects or the one that uses the most trendy technologies. It is the one that clearly and concisely shows you can build things that work, that you write code others can understand, and that you have thought through the problems you solved.

Three well-executed projects, with working demos, clear READMEs and clean code will always beat ten mediocre ones. Spend the time you would normally spend on quantity on quality, and your job-search results will be noticeably better.
