---
title: "AI API pricing compared in 2025: OpenAI vs Anthropic vs Google"
description: "A detailed analysis of per-token pricing for GPT-4o, Claude and Gemini. Strategies to reduce costs in production."
pubDate: 2025-05-14
author: "Pablo Alcalde García"
tags: ["ai", "pricing", "api", "openai", "anthropic", "google"]
draft: false
---

One of the first questions that comes up when integrating AI into a project is: how much will it cost? The honest answer is: it depends, but with the right data you can estimate it quite well.

In this article I compare the prices of the main AI APIs in 2025 and give you concrete strategies to reduce spend.

## How AI APIs are billed

Most APIs charge per **token** (units of text, roughly 4 characters or ¾ of an English word). The price is expressed in **dollars per million tokens ($/MTok)** and distinguishes between:

- **Input tokens**: the text you send to the model (prompt + context)
- **Output tokens**: the text the model generates (the response)

Output tokens are usually more expensive than input tokens, as they require more compute.

## Price comparison (2025)

### OpenAI

| Model | Input ($/MTok) | Output ($/MTok) | Context |
|-------|----------------|-----------------|---------|
| GPT-4o | $2.50 | $10.00 | 128K |
| GPT-4o mini | $0.15 | $0.60 | 128K |
| o3 | $10.00 | $40.00 | 200K |
| o4-mini | $1.10 | $4.40 | 200K |

### Anthropic (Claude)

| Model | Input ($/MTok) | Output ($/MTok) | Context |
|-------|----------------|-----------------|---------|
| Claude Opus 4 | $15.00 | $75.00 | 200K |
| Claude Sonnet 4 | $3.00 | $15.00 | 200K |
| Claude Haiku 4 | $0.80 | $4.00 | 200K |

Anthropic offers **prompt caching**, which can cut the cost of input tokens by up to 90% on repeated prompts, an important differentiator for applications with fixed context.

### Google (Gemini)

| Model | Input ($/MTok) | Output ($/MTok) | Context |
|-------|----------------|-----------------|---------|
| Gemini 2.5 Pro | $1.25 | $10.00 | 1M |
| Gemini 2.5 Flash | $0.075 | $0.30 | 1M |
| Gemini 2.0 Flash | $0.10 | $0.40 | 1M |

Gemini stands out for its huge context window (up to 1M tokens) and competitive prices on the Flash models.

## Calculating the real cost of your application

### Practical example: a support chatbot

Suppose a chatbot that:
- Receives 1,000 queries per day
- Each query has a 500-token system prompt + 300 tokens of history + a 200-token question = 1,000 input tokens
- Generates responses of 400 output tokens

**With GPT-4o mini:**
- Input: 1,000 × 1,000 tokens = 1M tokens → $0.15/day
- Output: 1,000 × 400 tokens = 400K tokens → $0.24/day
- **Total: ~$0.39/day = ~$11.70/month**

**With Claude Haiku 4:**
- Input: 1M tokens → $0.80/day
- Output: 400K tokens → $1.60/day
- **Total: ~$2.40/day = ~$72/month**

**With Claude Sonnet 4 + Prompt Caching:**
- Uncached input: $3 × 0.5M = $1.50 (only the variable part)
- Cached input (the system prompt): $0.30 × 0.5M = $0.15
- Output: $15 × 0.4M = $6
- **Total: ~$7.65/day = ~$229/month**

## Strategies to reduce costs

### 1. Choose the right model for each task

Not everything needs the most powerful model. Categorise your calls:

- **Classification, simple extraction, formatting** → Haiku / GPT-4o mini / Gemini Flash
- **Analysis, writing, code** → Sonnet / GPT-4o / Gemini Pro
- **Complex reasoning, critical tasks** → Opus / o3 / Gemini Ultra

Using Haiku instead of Opus wherever it is enough can cut costs by up to 100x.

### 2. Prompt Caching (Anthropic)

If you have a long system prompt that repeats on every call, Anthropic's caching stores it and charges only 10% of the normal price from the second use onwards.

```python
messages = [
    {
        "role": "user",
        "content": [
            {
                "type": "text",
                "text": long_system_prompt,
                "cache_control": {"type": "ephemeral"}  # Mark for caching
            },
            {"type": "text", "text": user_question}
        ]
    }
]
```

### 3. Reduce context size

- Truncate the conversation history to the last N messages
- Summarise long conversations instead of sending them in full
- Remove unnecessary whitespace from the prompt

### 4. Request batching

For tasks that don't need an immediate response, the Batch APIs (OpenAI and Anthropic) offer a 50% discount in exchange for higher latency (up to 24h).

### 5. Application-level caching

For frequent questions with the same answer, store the answers in Redis or a database. Don't pay to compute the same thing twice.

## When to use cloud APIs vs local models

### Use a cloud API when:
- You need the highest response quality
- Volume is low or unpredictable
- You don't have a powerful GPU available
- Latency matters and you want guaranteed SLAs

### Use local models (Ollama) when:
- Volume is high and constant
- Data is sensitive and can't leave your infrastructure
- An open-source model's performance is enough for your use case
- You want a fixed cost (hardware/electricity only)

## Tools to monitor spend

- **LangSmith**: full tracing of LLM calls with cost breakdown
- **OpenAI Dashboard**: real-time usage with alerts
- **Anthropic Console**: usage metrics and cache hits
- **Helicone**: open-source proxy with cost analytics

## Conclusion

There is no single answer about which API to use. GPT-4o mini and Gemini Flash are unbeatable in price/performance for simple tasks. Claude Sonnet with caching is very efficient for applications with repetitive context. Reasoning models (o3, Opus) are only justified for tasks that require them.

What matters is monitoring spend from day one, choosing the minimum sufficient model for each task and applying caching aggressively.
