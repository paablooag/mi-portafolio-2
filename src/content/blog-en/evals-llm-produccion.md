---
title: "How to evaluate an LLM system (evals): a practical guide for production"
description: "How to know whether your AI application works: a reference dataset, metrics, LLM-as-judge, RAG evaluation and a Python script to start today."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Applied AI", "Evals", "LLMs", "Quality", "Testing"]
draft: false
---

The question almost nobody answers well on an AI project is: **how do you know it works?** A demo that "looks good" on three examples is not evidence. You change a prompt, or the provider updates the model, and you don't know whether you improved or got worse. **Evals** (evaluations) are the equivalent of tests for LLM systems, and they are what separates an experiment from a product.

## Why normal tests aren't enough

In traditional software, the same input gives the same output. With an LLM, the output varies and "correct" admits many forms. That is why you don't evaluate with `assert result == expected`, but with **sets of examples and quality criteria** measured in a repeatable way.

## Step 1: build your reference set (golden set)

It is the most valuable piece and the most ignored.

- Gather **30-100 real cases** (from your product, not invented).
- For each one, note the **correct answer or behaviour**.
- Include **hard cases and edge cases**: ambiguous questions, missing data, attempts to go off-topic.
- Keep expanding it with every failure you find in production.

A good set of 50 cases gives you more information than a thousand scattered manual tests.

## Step 2: choose what to measure

Depending on the task:

| Task | What to measure |
|---|---|
| Classification / extraction | Accuracy, precision and recall per field |
| Structured JSON | % of outputs valid against the schema |
| Summary or writing | Scored criteria (faithfulness, completeness, tone) |
| Questions over documents (RAG) | Faithfulness to the context and relevance (see below) |
| Agents | Task completion rate, steps used, tool errors |

Also measure **cost and latency**: a quality improvement that triples spend may not be worth it.

## Step 3: a minimal script in Python

```python
import json
from dataclasses import dataclass

@dataclass
class Case:
    input: str
    expected: str

CASES = [
    Case("It arrived broken and late", "complaint"),
    Case("Do you ship to the Canary Islands?", "question"),
    Case("Great, I'll order again", "praise"),
]

def system(text: str) -> str:
    """Your model call (or your complete pipeline) goes here."""
    ...

def evaluate():
    hits = 0
    failures = []
    for c in CASES:
        output = system(c.input).strip().lower()
        if output == c.expected:
            hits += 1
        else:
            failures.append({"input": c.input, "expected": c.expected, "got": output})
    print(f"Accuracy: {hits}/{len(CASES)} = {hits/len(CASES):.0%}")
    print(json.dumps(failures, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    evaluate()
```

Run it **before and after every change** to the prompt, model or parameters. Save the results with the date: that way you see the evolution.

## Step 4: LLM as a judge (with precautions)

For free-text answers, there is no single correct answer. A common technique is to use **another model as a judge**, giving it a rubric:

```
You are an evaluator. Score the answer from 1 to 5 according to:
- Faithfulness: it only states what is in the context.
- Completeness: it covers what was asked.
Return JSON: {"faithfulness": n, "completeness": n, "reason": "..."}
```

It works, but it has known biases:

- It tends to prefer **longer** answers and **its own** (same model).
- It is sensitive to the order and the wording of the rubric.
- **Validate it with humans**: review a sample by hand and check that the judge agrees with you.

## Evaluating a RAG system

A [RAG](/en/blog/rag-sistemas-recuperacion) has two parts that can fail separately, so evaluate them separately:

1. **Retrieval**: do the fragments it finds contain the answer? (context recall and precision)
2. **Generation**: is the answer based on those fragments and does it answer the question? (faithfulness and relevance)

If the answer is bad, knowing which of the two failed tells you where to act. More in [RAG vs long context](/en/blog/rag-vs-contexto-largo).

## Evals in the development cycle

- **Locally**: before changing a prompt.
- **In CI**: a fast subset on every pull request; fail if it drops below a threshold.
- **In production**: log a sample of real interactions, review it and turn it into new cases.

That fits with the other good practices of [integrating AI into your workflow](/en/blog/ia-en-flujo-de-trabajo-dev) and with [AI-generated tests](/en/blog/ia-para-generar-tests).

## Common mistakes

1. **Evaluating with the same examples you tuned the prompt on.** Keep a test set you never touch.
2. **A single number.** Look at the failures one by one: that is where the learning is.
3. **Ignoring variability.** If the output changes between runs, repeat each case several times.
4. **Not measuring what it costs.**

## Conclusion

You don't need a sophisticated platform to start: you need **50 real cases, a script and the discipline to run it on every change**. That already puts you ahead of most AI projects.

If you want to set up an evaluation system for your AI product, [let's talk](/en#contacto).
