---
title: "llms.txt: what it is, what it's for and whether it's worth creating"
description: "What the llms.txt file is, how to write it, what the data does (and doesn't) say about AI actually using it, and when it makes sense to add it to your site."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["SEO", "llms.txt", "AI", "Technical SEO", "GEO"]
draft: false
---

If you follow the SEO world, you will have seen `llms.txt` everywhere. It is presented as "the `robots.txt` for AI". Before spending an afternoon on it, it is worth separating what it is, what is really known and what is enthusiasm.

## What llms.txt is

It is a **proposal** (published by Jeremy Howard in 2024) to place at the root of your site (`yourdomain.com/llms.txt`) a **Markdown** file that summarises your website in a form a language model can read easily: what it is about, and links to the key pages with a short description.

The motivation is practical: models have limited context and websites are full of navigation, ads and JavaScript. A clean, curated index saves them work.

## How to write it

The proposed format is simple: a title, a summary in a quote and sections with lists of links.

```markdown
# Pablo Alcalde García

> Portfolio and blog of an AI Software Engineer: applied AI, full-stack
> development with Astro, Nuxt and FastAPI, and technical SEO.

## Services

- [Contact and call request](https://pabloalcalde.dev/en#contacto): how to work together
- [Projects](https://pabloalcalde.dev/en/proyectos): real cases

## Featured guides

- [What an AI Software Engineer does](https://pabloalcalde.dev/en/blog/que-hace-un-ai-software-engineer): profiles and when to hire them
- [Ollama: local models](https://pabloalcalde.dev/en/blog/ollama-guia-completa): installation and usage

## Optional

- [Full blog](https://pabloalcalde.dev/en/blog)
```

There is also a variant, `llms-full.txt`, with the full documentation content in one file, designed mainly for technical documentation.

## Do search engines and assistants really use it?

Here is the uncomfortable part: there is **no public, widespread confirmation** that the major search engines or assistants read `llms.txt` to decide what to cite or how to rank. Some search engine representatives have explicitly said they don't use it as a ranking signal. On the other hand, there are **developer tools and agents** that do consume it, especially for library documentation.

Translation: don't expect a ranking boost from having it.

## So, is it worth it?

| Case | Value |
|---|---|
| Technical documentation for a library or API | **High**: coding assistants consult it |
| Content site with many pages | Low-medium, minimal cost |
| Small store or corporate site | Low: your time pays off more elsewhere |

If you have developer documentation, add it. In other cases it is a cheap experiment (30 minutes), but it **doesn't replace what does work**.

## What moves the needle before llms.txt

1. Useful, original content ([how Google's algorithm works](/en/blog/como-funciona-el-algoritmo-google)).
2. A healthy technical base: crawling, speed, server-rendered HTML ([technical SEO](/en/blog/seo-tecnico-guia)).
3. Correct structured data ([JSON-LD in 2026](/en/blog/json-ld-datos-estructurados-2026)).
4. A strategy designed for AI answers ([GEO](/en/blog/seo-para-ia-geo)).

## How to publish it in Astro or Nuxt

It is a static file. In **Astro**, put it in `public/llms.txt`. In **Nuxt**, in `public/llms.txt` (Nuxt 4: `public/` at the root). It is served as-is at `/llms.txt`. If you generate it from your content, do it at build time so it doesn't go stale.

## Conclusion

`llms.txt` is a reasonable idea with limited evidence of SEO impact. Use it if you have technical documentation or if it costs you half an hour; don't attribute miracles to it. Invest in the basics first.

Want a technical review of your site before adopting trends? [Ask me for a call](/en#contacto).
