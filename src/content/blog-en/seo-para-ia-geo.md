---
title: "SEO for AI answers (GEO): how to get cited"
description: "What GEO (Generative Engine Optimization) is, how it is similar to and different from SEO, and what you can do today to appear in ChatGPT, Gemini and Perplexity answers."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["SEO", "GEO", "AI", "Rankings", "Digital Marketing"]
draft: false
---

More and more people don't click ten blue links: they ask an assistant and read an answer. Search engines show AI-generated summaries, and assistants such as ChatGPT, Gemini or Perplexity cite sources. That has given a name to a new discipline: **GEO (Generative Engine Optimization)**, or SEO for generative engines.

An honest warning before we start: **nobody outside the platforms themselves knows a guaranteed formula** for appearing in those answers, and they change often. What follows are reasonable practices, consistent with what is known about how these systems work, not promises.

## What GEO is and how it resembles SEO

A generative engine does, broadly, three things: it **finds** relevant pages (often using a traditional search engine behind the scenes), it **reads** their content and it **writes** an answer citing some sources.

Practical consequence: **good SEO is still the foundation**. If your page isn't crawled, indexed or ranked, it is very hard for it to become a source for an answer. GEO is a layer on top, not a replacement.

| | Classic SEO | GEO |
|---|---|---|
| Goal | Appear in the results list | Be **cited or mentioned** in the answer |
| Typical metric | Position, clicks | Mentions, citations, referred traffic |
| Main lever | Relevance + authority + experience | Clarity, citable data and authority |

## 7 practices that make sense

### 1. Answer the question at the start

These systems extract fragments. If your page answers directly in the first lines ("X is…", "To do Y, follow these steps"), it is easier to summarise and cite. Use an inverted-pyramid structure.

### 2. Use headings that are real questions

`## How much does … cost?`, `## When should you use …?`. They reflect how people ask and make it easier for a system to locate the right fragment.

### 3. Provide your own data and experience

Generic content is already everywhere. What a model can't produce on its own (your own data point, a real case, a measured comparison) is exactly what gives a reason to cite you. It is the same principle as Google's E-E-A-T.

### 4. Write with verifiable facts and attribute sources

Cite your sources and dates. A text with verifiable claims inspires more trust, in people and in the systems that read them.

### 5. Keep an impeccable technical base

- **Crawlable**, fast pages (see [technical SEO](/en/blog/seo-tecnico-guia) and [Core Web Vitals](/en/blog/core-web-vitals-2025)).
- Main content in **server-rendered HTML**, not only loaded with JavaScript (see [SEO for developers](/en/blog/seo-para-desarrolladores-web)).
- **Structured data** consistent with the content (see [JSON-LD in 2026](/en/blog/json-ld-datos-estructurados-2026)).

### 6. Decide which bots to allow

Many assistants have their own crawler and respect `robots.txt`. Some common user agents: `GPTBot` (OpenAI), `ClaudeBot` (Anthropic), `PerplexityBot`, and `Google-Extended` (a control over use of content for certain Google AI products). Blocking them protects your content from being used, but it can also reduce your presence in their answers. It is a business decision, not a technical one:

```
# Example: allow everything except a private folder
User-agent: GPTBot
Disallow: /private/

User-agent: ClaudeBot
Disallow: /private/
```

Check each provider's current documentation, because names and behaviours change.

### 7. Build brand authority

Being mentioned on reference sites in your sector, having a clear profile (author, company, links) and consistent data across platforms helps you get recognised as a reliable source. It is the link building and reputation work of always ([link building strategies](/en/blog/link-building-estrategias-2025)).

## What to avoid

- **Stuffing in "phrases AI likes".** There is no evidence it works and it makes reading worse.
- **Mass-produced content without review.** Google penalises content created to rank rather than to help ([how the algorithm works](/en/blog/como-funciona-el-algoritmo-google)).
- **Measuring only clicks.** Part of the visibility no longer generates a click.

## How to measure it

1. Define 20-30 real questions your customers ask.
2. Ask them periodically to the main assistants and note whether they cite you, how, and which competitors they cite.
3. In analytics, review referred traffic from AI assistant domains.
4. Repeat every month and compare. It is manual but revealing.

## Conclusion

GEO doesn't replace SEO: it extends it. If your content is clear, useful, with your own data and technically impeccable, you have the best possible foundation, whatever the algorithm of the moment.

If you want to review your website's SEO and content strategy with search engines and AI assistants in mind, [write to me or ask for a call](/en#contacto).
