---
title: "How to use GitHub to get a job as a developer"
description: "A practical guide to optimising your GitHub profile, making your repositories shine, contributing to open source and using the platform as a job-search tool."
pubDate: 2025-05-20
author: "Pablo Alcalde García"
tags: ["github", "portfolio", "career", "jobs", "open-source"]
draft: false
---

Your GitHub profile is probably the most important document in your job search as a developer. More than your CV in many cases, because the CV says what you know how to do, but GitHub shows what you actually do. A technical recruiter or a senior engineer who reviews your profile can see your level of code in minutes, and that first impression matters enormously.

I have reviewed hundreds of candidates' GitHub profiles over my career, and the difference between the ones that work and the ones that don't usually comes down to the same factors. In this article I'll show you exactly how to optimise each part of your presence on GitHub to maximise your chances in the job search.

## The GitHub profile README: your technical business card

Since 2020, GitHub has allowed you to create a special README that appears on your profile page. To activate it, create a repository with the same name as your GitHub username and add a `README.md`. This will be the first thing anyone visiting your profile sees.

A good profile README is not a list of technologies with emojis. Everybody does that and it says nothing relevant. A good profile README communicates:

**Who you are and what you specialise in.** Not just "frontend developer" but something with more character: "I build user interfaces with Vue and Nuxt, with a special interest in web performance and accessibility."

**What you are working on now.** A personal project in progress, something you are learning, an open-source contribution. This shows you are active and have intrinsic motivation.

**How to contact you.** Email, LinkedIn, personal portfolio. Make it clear and accessible.

**A few numbers that give context to your experience.** You don't have to inflate anything: if you have 3 years of frontend experience, say so. If you have contributed to well-known open-source projects, mention it.

What to avoid: skill bars with percentages (what does it mean that you know JavaScript at 90%?), statistics widgets showing green lines of code (they impress nobody with real knowledge), and endless lists of technology logos.

---

## How to make your repositories shine

Your repositories are the main body of your portfolio. Every public repository you have is a signal, and signals accumulate. Here are the factors that make the difference:

### Each project's README

I already mentioned this in the article about personal projects, but it's worth repeating here: a README without information is a missed opportunity. Every project you want to highlight must have a README that explains what it does, why it exists, how to run it and which technologies it uses.

Add screenshots or GIFs of the project running. An image is worth far more than paragraphs describing the interface. If the project is deployed, put the link in the repository's "About" section (the right-hand column on GitHub).

### Clean commits and descriptive messages

A project's commit history says a lot about how you work. Commits with messages such as "fix", "update", "changes", "asd" or "test" communicate carelessness. Commits with messages such as "add JWT authentication middleware for protected routes" or "refactor user store to use Pinia composition API" communicate professionalism.

Adopt a commit convention. The most popular in modern projects is Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`. It isn't mandatory, but it is highly valued.

### Code organisation

A repository with all the files at the root and no structure is a warning sign. A clear and consistent folder structure (for example, `src/components`, `src/views`, `src/composables`, `src/stores` for a Vue project) shows you think about organisation from the start.

### Branches and workflow

If you use branches for features and merge them with PRs into main (even when working alone), you demonstrate that you know how to work in a team because you use the workflow of real teams. If you have a single `main` branch with direct commits, it is less interesting.

---

## Pinned repositories: choose strategically

GitHub lets you pin up to 6 repositories that appear highlighted on your profile. This is one of the most important decisions in your GitHub presence.

Don't leave the default pinned repos (which are usually the most recent or the ones with the most stars). Choose strategically:

- **1-2 flagship projects:** The most complete, best documented, which best demonstrate your core skills
- **1 project showing technical range:** If your main stack is Vue but you also know Node or have database experience, a project that shows it
- **Open-source contributions:** If you have forks of well-known projects where you have contributed, pin them. They say a lot
- **One project under active construction:** Shows you keep building things and that you are active

For each pinned repo, always fill in the description and the topics (technology tags). This makes the profile more readable at a glance.

---

## GitHub Pages for live demos

GitHub Pages lets you deploy static sites for free directly from a repository. For pure frontend projects (plain HTML, CSS, vanilla JS, or Vue/React apps built as static), it is the simplest way to have a live demo.

Go one step further: use GitHub Actions to deploy automatically when you push to main. Even a basic CI/CD workflow on a personal project shows you know these practices.

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci && npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

This shows automation knowledge that many junior candidates don't have.

---

## Contributing to open source: the credibility multiplier

Contributing to open-source projects is, in my view, the biggest differentiator a GitHub profile can have. It shows several things at once: that you can read and understand other people's code, that you know how to communicate in open development environments, and that you contribute to the community.

### How to start contributing

**Start small.** You don't have to add complex features in your first contribution. Fixing a typo in the documentation, improving a README, adding a test for a case that wasn't covered, translating documentation. All of these are valid and welcome contributions.

**Use GitHub labels.** Active repositories usually tag issues with `good first issue` or `help wanted` to signal where new contributors are welcome. Filter by these labels to find where to start.

**Contribute to tools you use.** If you find a bug in a library you use in your projects, report it with a complete reproduction case. If you know how to fix it, open a PR. It is much easier to contribute to something you know than to something completely new.

**Smaller projects first.** Massive projects such as Vue, React or Linux have complex contribution processes. Start with medium-sized projects that have an active community but less bureaucracy.

---

## Green squares and why they matter (and why you shouldn't obsess)

GitHub's contribution calendar, that grid of green squares showing your daily activity, is one of the first visual elements anyone visiting your profile sees.

The truth about green squares:

**They matter partially.** A profile with regular activity communicates that you are active, that you keep building things and that code is not just something you do at work. A steady streak over months has an undeniable positive visual impact.

**They don't matter as much as you think.** Experienced technical recruiters know that green squares can be "inflated" with trivial commits. What matters is the quality of the repositories, not the number of green squares.

**The mistake of obsession:** I have seen candidates make empty commits or one-line changes every day just to keep a streak. This doesn't fool anyone with experience and doesn't really improve your profile.

My recommendation: work on your projects naturally and consistently. If you build real projects regularly, the green squares will come on their own.

---

## Other profile details that make the difference

**A real profile photo:** Don't use the avatar GitHub generates. A photo of you (it doesn't have to be formal, just authentic) makes the profile more human and approachable.

**Full name and location:** Make it easy for recruiters to find you. If you're looking for work in a specific city, put it. If you're open to remote, put that too.

**A concise bio:** No more than two or three lines. Main stack, role sought, something personal if you want.

**External links:** Your personal portfolio, LinkedIn, and if you have a technical blog, the link to the blog. Anything that helps the person reviewing you get to know you better.

**Organisations:** If you belong to GitHub organisations (meetup groups, community projects, etc.), they appear on your profile and give context about your participation in the community.

---

## The complete strategy: from passive profile to active profile

A GitHub that works for you in the job search is not one that simply exists, but one that actively communicates your level and motivation. The complete strategy is:

1. Optimised and up-to-date profile README
2. 3-4 pinned repositories with solid, well-documented projects
3. Regular and visible activity (not artificial)
4. At least one open-source contribution
5. GitHub Pages for live demos of your main projects
6. Basic CI/CD in at least one of your projects
7. Commits with descriptive messages and a good branch structure

You don't have to implement all of this at once. Start with the profile README and by cleaning up and documenting your best project. Then build the rest gradually.

---

## Conclusion

GitHub is not just a version control system: it is the social network of developers and, today, a job platform as important as LinkedIn for technical profiles. Treat it as such: with care, with strategy, and with the same energy you would put into your CV.

The difference between a GitHub profile that opens doors and one that closes them lies in the details, and those details are entirely in your hands.
