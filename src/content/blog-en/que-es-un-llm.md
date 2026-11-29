---
title: "What an LLM is and how it works: a guide for developers"
description: "Learn what a Large Language Model is, how it is trained with transformers and tokens, and when to use each type of model in your projects."
pubDate: 2025-01-10
author: "Pablo Alcalde García"
tags: ["ai", "llm", "artificial-intelligence", "machine-learning"]
draft: false
---

If you have been in software development for a while, you have probably heard of GPT, Claude, Gemini or Llama. All of them are examples of **Large Language Models (LLMs)**. But what lies behind that label? How does one of these models actually work? In this guide we'll demystify LLMs from a developer's point of view.

## What an LLM is

An LLM is a type of artificial intelligence model trained on huge amounts of text with the goal of predicting and generating natural language. Put simply: given an input text, the model can continue it coherently, answer questions, summarise documents, write code or translate between languages.

The word "large" refers both to the number of parameters in the model, which can reach hundreds of billions, and to the volume of data it was trained on, often trillions of tokens from books, articles, source code and web pages.

### Differences from classic NLP models

Before the LLM era, natural language processing (NLP) relied on specialised models for each task: a sentiment classifier, a translation model, an entity recognition system. Each one needed its own labelled dataset and its own training process.

LLMs broke this pattern by being general-purpose models: a single pretrained model can tackle hundreds of different tasks just by changing the prompt.

## The Transformer architecture

The core component of most modern LLMs is the **Transformer** architecture, introduced in the paper "Attention Is All You Need" (Vaswani et al., 2017). It is essential to understand its key pieces.

### Multi-head attention

The attention mechanism lets the model weigh the importance of each token in relation to all the others. Imagine the model is processing the sentence "The bank was full of fish": the attention mechanism helps it understand whether "bank" refers to a riverbank or a financial institution, by looking at the context ("fish").

The multi-head version runs this process several times in parallel with different linear projections, which lets it capture different kinds of semantic and syntactic relationships at the same time.

### Encoder and decoder

The original Transformer had an encoder block and a decoder block. Modern LLMs, however, usually use only the decoder (as in GPT) or only the encoder (as in BERT), depending on the task:

- **Decoder-only:** ideal for text generation. The model predicts the next token autoregressively.
- **Encoder-only:** ideal for comprehension tasks such as classification or semantic search.
- **Encoder-decoder:** common in translation or summarisation tasks.

## Tokens and embeddings

To understand how an LLM "reads", we need to talk about **tokens** and **embeddings**.

### What a token is

A token is not exactly a word. It is the basic unit the model works with. Depending on the tokeniser used, a token can be a whole word, a syllable, a character or even a fragment of code. For example, the Spanish word "desarrolladores" might be split into several tokens: "des", "arro", "lladores".

This fragmentation is done with algorithms such as **Byte-Pair Encoding (BPE)** or **SentencePiece**, which build a vocabulary of common subwords from the training data.

In practice, a rough rule is that **1 token is about 4 characters in English**, or roughly 0.75 words. In other languages or in code, the ratio can vary.

### What an embedding is

Each token is converted into a vector of real numbers called an **embedding**. This vector represents the token in a high-dimensional vector space, where semantically similar tokens sit close to each other.

Embeddings are not static: in modern Transformers, a token's embedding changes depending on the context it appears in (thanks to the attention mechanism). This is called a contextualised embedding.

## How an LLM is trained

Training an LLM happens in several stages.

### Pretraining

The first stage is **pretraining** on a massive text corpus. The objective is next-token prediction: given the text "The capital of France is", the model must learn to predict "Paris".

This process runs millions of gradient-descent steps, updating the model's weights to minimise prediction error. It requires specialised hardware (clusters of GPUs or TPUs) and can take weeks or months.

### Fine-tuning

After pretraining, the model has general knowledge of language but is not optimised to follow instructions. This is where **supervised fine-tuning (SFT)** comes in: the model is trained on pairs of instructions and desired answers written by humans.

### RLHF

The most sophisticated step is **Reinforcement Learning from Human Feedback (RLHF)**. Human evaluators score different answers from the model, and those scores are used to train a reward model. Then, through reinforcement learning (PPO, for example), the LLM is adjusted to maximise that reward, learning to produce answers that people prefer.

## Practical use cases for developers

As a developer, LLMs open up a huge range of possibilities:

### Code assistants

Tools such as GitHub Copilot or Cursor use LLMs to autocomplete code, refactor functions or generate unit tests from natural-language descriptions. You can integrate model APIs directly into your editor or CI/CD workflow.

### Information extraction

LLMs can analyse unstructured documents (contracts, reports, emails) and extract specific fields in JSON format. This replaces complex classic NLP pipelines with a single API call.

### Content generation

From product descriptions to automatic translations or summaries of technical documentation, LLMs are extremely versatile for text generation.

### Autonomous agents

By combining an LLM with external tools (web search, code execution, database access), you can build agents that plan and carry out complex tasks autonomously.

## Differences between the main models

Not all LLMs are the same. Broadly speaking:

| Model | Company | Strength |
|-------|---------|----------|
| GPT-4o | OpenAI | Versatility, vision, plugin integrations |
| Claude | Anthropic | Long context, instruction following, safety |
| Gemini | Google | Integration with the Google ecosystem, multimodality |
| Llama | Meta | Open source, runs locally |
| Mistral | Mistral AI | Efficiency, lightweight models, open source |

The choice depends on factors such as cost per token, context window size, privacy requirements or whether you need to run the model locally.

## Limitations to keep in mind

LLMs are not omniscient. As a developer, you should keep in mind:

- **Hallucinations:** the model can produce false information with complete confidence. Always validate critical answers.
- **Knowledge cutoff:** the model only knows information up to its training date.
- **Context window:** there is a limit to how much text the model can process at once.
- **Cost:** API calls have a per-token cost that can scale quickly in high-traffic applications.

## Conclusion

Understanding what lies behind an LLM helps you make better design decisions when you build applications that use them. You don't need to implement one from scratch to take advantage of them, but knowing how tokens, embeddings and the attention mechanism work gives you an edge when optimising prompts, managing costs and debugging unexpected behaviour.

In the upcoming posts of this series we'll explore how to integrate LLMs into real applications, how to use Ollama to run them locally and how to master prompt engineering.
