---
title: "Claude in 2025: a complete guide to Opus, Sonnet and Haiku models"
description: "Everything about Anthropic's Claude model family: capabilities, pricing, use cases and how to get the most out of them in your projects."
pubDate: 2025-08-10
author: "Pablo Alcalde García"
tags: ["claude", "anthropic", "ai", "llm", "api"]
draft: false
---

Claude is Anthropic's AI model, and in 2025 it has established itself as one of the most solid options for enterprise applications and software development. I work with Claude daily at UST and on personal projects, so I'm sharing what I've learned about when to use each model and how to get the most out of it.

## The Claude model family

Anthropic organises its models in three tiers, each with a different balance between capability, speed and price.

### Claude Opus 4

The most capable model in the family. Designed for tasks that require deep reasoning, complex analysis and high-quality outputs.

**Key capabilities:**
- Advanced mathematical and scientific reasoning
- Complex code analysis and systems architecture
- Long, coherent writing (reports, essays, documentation)
- Following very precise instructions in long contexts
- Context window: 200K tokens

**When to use it:**
- Analysis of complex legal or financial documents
- Refactoring large legacy systems
- Generating extensive technical documentation
- Critical tasks where quality outweighs cost

**Approximate price:** $15/MTok input, $75/MTok output

### Claude Sonnet 4

The sweet spot of the family. It offers very solid capabilities at a reasonable price, and it is the model I use most in production.

**Key capabilities:**
- High-quality code in multiple languages
- Analysis and synthesis of complex information
- Detailed answers with good instruction following
- Excellent for multi-step AI pipelines
- Context window: 200K tokens

**When to use it:**
- Code assistants in IDEs
- Content generation and analysis
- Document processing pipelines
- Most enterprise use cases

**Approximate price:** $3/MTok input, $15/MTok output

### Claude Haiku 4

The fast, economical model. It is surprising for its capability given its price.

**Key capabilities:**
- Fast responses (low latency)
- Classification and data extraction
- Content moderation tasks
- Real-time chatbot responses
- Context window: 200K tokens

**When to use it:**
- High-volume chatbots
- Automatic classification of tickets or forms
- Extracting structured data from text
- Any repetitive task where speed matters

**Approximate price:** $0.80/MTok input, $4/MTok output

## Unique features of Claude

### 200K-token context window

All Claude models support up to 200,000 tokens of context (about 150,000 words, or the equivalent of a whole novel). This makes them especially useful for:

- Analysing entire codebases
- Processing long documents without chunking
- Very long conversations with full history
- Extensive documentation repositories

### Prompt Caching

One of Claude's most important differentiators for production applications. If you have a system prompt that repeats across many calls, you can mark it for caching:

```python
import anthropic

client = anthropic.Anthropic()

# The long system prompt is cached after the first call
response = client.messages.create(
    model="claude-sonnet-4-5",
    max_tokens=1024,
    system=[
        {
            "type": "text",
            "text": your_long_system_prompt,
            "cache_control": {"type": "ephemeral"}
        }
    ],
    messages=[
        {"role": "user", "content": user_question}
    ]
)
```

The cache lasts 5 minutes and reduces the cost of cached tokens to 10% of the normal price. In applications with system prompts of 10K+ tokens, savings can reach 80-90%.

### Thinking (extended reasoning)

Claude Sonnet and Opus support "extended thinking" mode, where the model can reason internally before responding. Useful for:

- Complex mathematical problems
- Decisions with multiple factors
- Analyses where the process is as important as the result

```python
response = client.messages.create(
    model="claude-sonnet-4-5",
    max_tokens=16000,
    thinking={
        "type": "enabled",
        "budget_tokens": 10000  # Tokens for internal thinking
    },
    messages=[{"role": "user", "content": complex_problem}]
)
```

### Tool Use (function calling)

Claude has robust tool support, allowing you to build agents that call external functions:

```python
tools = [
    {
        "name": "get_weather",
        "description": "Gets the current weather for a city",
        "input_schema": {
            "type": "object",
            "properties": {
                "city": {"type": "string", "description": "Name of the city"}
            },
            "required": ["city"]
        }
    }
]

response = client.messages.create(
    model="claude-haiku-4-5-20251001",
    max_tokens=1024,
    tools=tools,
    messages=[{"role": "user", "content": "What's the weather in Madrid?"}]
)
```

## Comparison with GPT-4o and Gemini

| Feature | Claude Sonnet 4 | GPT-4o | Gemini 2.5 Pro |
|---------|-----------------|--------|----------------|
| Reasoning | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Code | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Instruction following | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Context window | 200K | 128K | 1M |
| Prompt caching | ✅ | ✅ | ✅ |
| Price (input $/MTok) | $3 | $2.50 | $1.25 |

Claude stands out especially for following complex instructions and for coherence in long outputs.

## Practical tips

### For software development

Claude is especially good at code. These patterns work very well:

```
Project context:
- Stack: [your stack]
- Conventions: [your conventions]
- Constraints: [specific limitations]

Task: [specific description]

Existing code:
[relevant code]
```

### For document analysis

With the 200K-token window you can send whole documents. For very long documents, add instructions on where to look:

```
Analyse the following contract. Focus especially on:
1. Termination clauses
2. Financial penalties
3. Confidentiality obligations

[full contract]
```

### Managing responses

Claude tends towards long, elaborate responses. If you need more concise answers:

```
Answer concisely and directly. Maximum 3 paragraphs.
Don't include introductions or conclusions.
Go straight to the point.
```

## Conclusion

Claude is an excellent option for AI projects that require quality, coherence and the ability to follow complex instructions. Prompt caching makes it especially efficient in applications with repetitive prompts.

My recommendation: start with Haiku for prototyping and high-volume tasks, use Sonnet as the main production model, and reserve Opus for truly complex tasks that justify the higher cost.
