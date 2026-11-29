---
title: "Ollama: run AI models locally on your own machine"
description: "Complete Ollama guide: installation, models such as Llama and Mistral, essential commands and integration into projects without depending on cloud APIs."
pubDate: 2025-02-20
author: "Pablo Alcalde García"
tags: ["ollama", "llm", "ai", "local-ai", "open-source"]
draft: false
---

What if you could run a language model as powerful as Llama 3 or Mistral directly on your computer, without sending any data to external servers and without paying a cent per token? With **Ollama**, this is possible today. In this guide I show you everything you need to start using AI models locally.

## What Ollama is

Ollama is an open-source tool that lets you download and run LLMs on your own machine in an extremely simple way. Its main value proposition is removing all the technical friction that historically made it hard to run models locally: building from source, managing CUDA dependencies, setting up environments...

With Ollama, downloading and using a model is as simple as:

```bash
ollama run llama3.2
```

And that's it. The model downloads, loads into memory and you can start chatting with it.

### Why use Ollama instead of cloud APIs

The main reasons to choose Ollama over the APIs from OpenAI, Anthropic or Google are:

- **Total privacy**: data never leaves your machine. Essential for projects with sensitive data.
- **No cost per use**: once the model is downloaded, there is no cost per call or per token.
- **No internet dependency**: it works completely offline.
- **Customisation**: you can fine-tune models and create custom versions.
- **No rate limits**: you can make as many requests as your hardware allows.

The obvious trade-off is the hardware required, and that local models usually have less capability than the largest models in the cloud.

## Installation

### Linux and macOS

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

The script automatically detects your operating system and architecture. On macOS you can also download it as an application from [ollama.com](https://ollama.com).

### Windows

Download the installer from the official page. Ollama for Windows also installs a background service that manages the models.

### Verify the installation

```bash
ollama --version
```

If everything went well, you will see something like `ollama version 0.4.x`.

## Hardware requirements

This is the most important point. LLMs are large models that need memory to load. The general rule:

| Model size | RAM needed | Example |
|------------|------------|---------|
| 1B - 3B parameters | 2 - 4 GB | Llama 3.2 1B |
| 7B parameters | 6 - 8 GB | Mistral 7B |
| 13B parameters | 10 - 16 GB | Llama 2 13B |
| 34B parameters | 20 - 32 GB | CodeLlama 34B |
| 70B parameters | 40 - 64 GB | Llama 3 70B |

If you have a compatible GPU, Ollama detects it automatically and performance improves noticeably. With CPU the model works, but more slowly.

## Available models

The catalogue of models available in Ollama is broad and grows constantly. You can see all of them at [ollama.com/library](https://ollama.com/library).

### General-purpose models

**Llama 3.2** (Meta): one of the most powerful open-source models available. The 3B version is ideal for machines with little RAM, while the 70B rivals commercial models.

```bash
ollama pull llama3.2        # 3B parameters
ollama pull llama3.2:11b    # 11B parameters
```

**Mistral** (Mistral AI): excellent quality-to-size ratio. The 7B model is surprisingly capable for its size and runs well on machines with 8 GB of RAM.

```bash
ollama pull mistral
```

**Gemma 2** (Google): quality models in several sizes: 2B, 9B and 27B.

```bash
ollama pull gemma2
ollama pull gemma2:27b
```

**Phi-4** (Microsoft): small but very efficient models for reasoning tasks.

```bash
ollama pull phi4
```

### Models specialised for code

**CodeLlama** (Meta): based on Llama, trained specifically to generate and analyse code.

```bash
ollama pull codellama
ollama pull codellama:34b  # More powerful, needs more RAM
```

**DeepSeek Coder**: one of the best models for code, especially for Python, JavaScript and TypeScript.

```bash
ollama pull deepseek-coder
```

**Qwen2.5-Coder**: another excellent option for programming, with support for more than 40 languages.

```bash
ollama pull qwen2.5-coder
```

### Multimodal models (vision)

**LLaVA**: can analyse images as well as text.

```bash
ollama pull llava
```

## Essential commands

### Managing models

```bash
# Download a model without running it
ollama pull mistral

# List downloaded models
ollama list

# Delete a model
ollama rm mistral

# Show detailed information about a model
ollama show mistral

# Copy a model locally
ollama cp mistral my-custom-mistral
```

### Running models

```bash
# Start an interactive chat
ollama run llama3.2

# Pass a prompt directly (non-interactive mode)
echo "What is the capital of Spain?" | ollama run mistral

# Run with a context file
ollama run codellama < my_code.py
```

### The Ollama server

Ollama includes an HTTP server that exposes an API compatible with OpenAI's. By default it listens on `http://localhost:11434`.

```bash
# Start the server (it is usually already running as a service)
ollama serve

# List available models via the API
curl http://localhost:11434/api/tags

# Make a generation request
curl http://localhost:11434/api/generate \
  -d '{"model": "llama3.2", "prompt": "Hello, how are you?"}'
```

## Integrating it into projects

### With Python (OpenAI-compatible)

Ollama's API is compatible with OpenAI's, which means you can use the official OpenAI SDK pointing at your local server:

```python
from openai import OpenAI

# Point to the local Ollama server
client = OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama"  # Any value works, it is not validated
)

response = client.chat.completions.create(
    model="llama3.2",
    messages=[
        {"role": "system", "content": "You are a programming assistant."},
        {"role": "user", "content": "Explain what a decorator is in Python."}
    ]
)

print(response.choices[0].message.content)
```

### With the native Ollama client

```python
import ollama

# Simple chat
response = ollama.chat(
    model='llama3.2',
    messages=[{'role': 'user', 'content': 'What is Docker?'}]
)
print(response['message']['content'])

# Streaming
for chunk in ollama.chat(
    model='mistral',
    messages=[{'role': 'user', 'content': 'Write a Python script to read a CSV.'}],
    stream=True
):
    print(chunk['message']['content'], end='', flush=True)
```

### With JavaScript / TypeScript

```typescript
const response = await fetch('http://localhost:11434/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'llama3.2',
    messages: [
      { role: 'user', content: 'What is 2 + 2?' }
    ],
    stream: false
  })
});

const data = await response.json();
console.log(data.message.content);
```

### Integration with LangChain

```python
from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage

llm = ChatOllama(model="llama3.2", temperature=0)

response = llm.invoke([HumanMessage(content="What is the MVC pattern?")])
print(response.content)
```

## Creating custom models with a Modelfile

One of Ollama's most powerful features is the ability to create custom models using a **Modelfile**, which works similarly to a Dockerfile.

```dockerfile
# Modelfile for a Python-focused assistant
FROM llama3.2

# Configure the system prompt
SYSTEM """
You are a Python expert with 10 years of experience.
Always provide practical code examples and follow
PEP 8 best practices. Explain the code step by step.
Always answer in English.
"""

# Tune parameters
PARAMETER temperature 0.3
PARAMETER top_p 0.9
PARAMETER num_ctx 4096
```

```bash
# Create the custom model
ollama create python-assistant -f ./Modelfile

# Use it
ollama run python-assistant
```

## Ollama vs cloud APIs: when to use each

| Criterion | Ollama | Cloud API |
|-----------|--------|-----------|
| Privacy | Excellent | Depends on the provider |
| Cost | Hardware only | Per token |
| Latency | Depends on hardware | Usually low |
| Model quality | Good for reasonable sizes | The best models |
| Maintenance | Manual updates required | Automatic |
| Scalability | Limited by hardware | Practically unlimited |
| Offline availability | Yes | No |

**Use Ollama when:**
- You work with sensitive data (medical, legal, financial).
- You want to experiment without worrying about cost.
- You need to work without internet.
- You are going to make many requests in a controlled environment.

**Use cloud APIs when:**
- You need the highest possible quality.
- You are going to production with variable traffic.
- You don't want to manage infrastructure.
- You need the latest capabilities (advanced vision, complex reasoning).

## Conclusion

Ollama has democratised access to LLMs in a way that was unthinkable for an individual developer just two years ago. With a single command you can have a powerful language model running on your machine, at no cost, with no subscriptions and with full privacy.

For projects where privacy matters, for experimentation and learning, or for offline environments, Ollama is simply unbeatable. For production with maximum quality or scale requirements, cloud APIs remain the most sensible option. The ideal is to know both and choose according to the context.

In the next post we'll look at how to get the most out of any LLM through advanced prompt engineering techniques.
