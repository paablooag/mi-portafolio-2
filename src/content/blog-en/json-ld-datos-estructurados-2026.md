---
title: "JSON-LD and structured data in 2026: what to implement and what no longer pays off"
description: "A practical guide to structured data with JSON-LD: the types that matter (Organization, Article, Product, LocalBusiness), @graph, validation and common mistakes."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["SEO", "Structured Data", "JSON-LD", "Technical SEO", "Schema.org"]
draft: false
---

Structured data is code that describes **what** a page's content is (an article, a product, a company, an event) in a format machines understand without guessing. It is almost always written in **JSON-LD**, the format Google recommends. In 2026 it is still useful, but it is worth knowing **what is worth implementing** and what no longer gives visible results.

## What it is for (and what it isn't)

It is for:

- Helping search engines **understand entities** (who you are, what you offer, who wrote this).
- Becoming eligible for **rich results** when the type is supported.
- Providing **clean, consistent data** to systems that summarise content, including AI-generated answers ([SEO for AI](/en/blog/seo-para-ia-geo)).

It is **not** for:

- Guaranteeing better rankings on its own. It is not a direct ranking factor.
- "Tricking": marking up data that isn't visible on the page breaks the guidelines and can lead to manual actions.

## What has changed: not everything gives a visible result

Google has been **restricting or removing** several rich results over the years. For example, **FAQ and HowTo** became very limited in practice. So, before investing time, check Google's **official structured data gallery** to see which types have a visible function today. Even where there is no rich result, correct markup still adds semantic context, but prioritise accordingly.

## The types worth implementing

| Type | Use it on | What for |
|---|---|---|
| `Organization` / `Person` | Home / about | Identity, links to profiles (`sameAs`), contact |
| `WebSite` | Home | Identifies the site and its name |
| `Article` / `BlogPosting` | Articles | Author, dates, headline, image |
| `BreadcrumbList` | Pages with hierarchy | Breadcrumbs in results |
| `Product` + `Offer` + `AggregateRating` | Product pages | Price, availability, ratings |
| `LocalBusiness` | Businesses with a premises | Address, hours, phone |
| `Event` | Events | Date, place, tickets |

## A complete example with @graph

The good practice is to describe **entities** and **connect** them with `@id`, instead of loose blocks:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://pabloalcalde.dev/#person",
      "name": "Pablo Alcalde García",
      "jobTitle": "AI Software Engineer",
      "url": "https://pabloalcalde.dev",
      "sameAs": [
        "https://www.linkedin.com/in/pabloalcaldegarcia",
        "https://github.com/paablooag"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pabloalcalde.dev/#site",
      "url": "https://pabloalcalde.dev",
      "name": "Pablo Alcalde García",
      "publisher": { "@id": "https://pabloalcalde.dev/#person" },
      "inLanguage": ["es-ES", "en-US"]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://pabloalcalde.dev/en/blog/evals-llm-produccion#article",
      "headline": "How to evaluate an LLM system (evals)",
      "datePublished": "2026-11-30",
      "author": { "@id": "https://pabloalcalde.dev/#person" },
      "isPartOf": { "@id": "https://pabloalcalde.dev/#site" }
    }
  ]
}
</script>
```

Notice that the article **references** the person and the site by `@id`: a small, coherent graph of entities is built.

## How to generate it in a framework

Generate the JSON from the page's **real data**, never copy it by hand into each one.

**Astro** (as on this very site):

```astro
---
const { title, description, date } = Astro.props;
const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description: description,
  datePublished: date.toISOString(),
  author: { "@type": "Person", name: "Pablo Alcalde García" },
};
---
<script type="application/ld+json" set:html={JSON.stringify(schema)} />
```

**Nuxt** with the Schema.org module, or with `useHead` inserting the script. More in [SEO for web developers](/en/blog/seo-para-desarrolladores-web).

## Validation

1. **Google's Rich Results Test**: tells you whether the page can be eligible for rich results.
2. **Schema Markup Validator** (schema.org): validates syntax and vocabulary independently of Google.
3. **Search Console → Enhancements**: errors and warnings at site level.

## Common mistakes

1. **Marking up content that isn't visible** on the page (breaks the guidelines).
2. **Outdated data**: prices, availability, hours that are no longer true.
3. **Missing required properties** or wrong types.
4. **Duplicating the same markup** in JSON-LD and Microdata with different values.
5. **Invented or self-published ratings** (self-reviews of your own business aren't eligible).
6. **Markup that only exists after running JavaScript** and not in the initial HTML. Better on the server ([technical SEO](/en/blog/seo-tecnico-guia)).

## Quick checklist

- [ ] `Organization` or `Person` + `WebSite` on the home page, with `sameAs`.
- [ ] `BlogPosting`/`Article` with author and dates on every article.
- [ ] `BreadcrumbList` where there is hierarchy.
- [ ] `Product`/`LocalBusiness` if applicable, with up-to-date data.
- [ ] Everything generated from real data and validated.

## Conclusion

Structured data isn't magic, but it is low-cost SEO hygiene: describe your entities clearly, connect them with `@graph`, keep the data up to date and validate. Prioritise what Google supports today and don't expect ranking miracles.

If you want a technical SEO audit of your site, [ask me for a call](/en#contacto).
