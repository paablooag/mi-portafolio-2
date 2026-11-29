---
title: "LLMs for developers: a practical integration guide"
description: "Learn to integrate LLMs into your applications with real examples in Python and JavaScript, streaming, function calling and the most recommended libraries."
pubDate: 2025-02-05
author: "Pablo Alcalde García"
tags: ["ai", "llm", "api", "development"]
draft: false
---

Integrating an LLM into an application is no longer reserved for research teams. With today's APIs, any developer can add artificial intelligence capabilities to their stack in a matter of hours. This guide covers the most common patterns, with real code and the most common mistakes worth avoiding from the start.

## Where to start: choosing your API

Before writing a single line of code, you need to choose which provider to work with. The most popular options are:

- **OpenAI** (GPT-4o, GPT-4o-mini): mature API, excellent documentation, huge community.
- **Anthropic** (Claude): stands out in long contexts, instruction following and safety.
- **Google** (Gemini): very competitive on price, natural integration with the Google Cloud ecosystem.
- **Groq / Together AI / Fireworks**: fast inference providers for open-source models.

To start, any of the three big ones works well. In this guide we'll use the OpenAI API as the reference, but the patterns are equivalent across providers.

## Your first API call

### Python

Install the official SDK:

```bash
pip install openai
```

A basic call has this structure:

```python
from openai import OpenAI

client = OpenAI(api_key="sk-...")

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a technical assistant expert in Python."},
        {"role": "user", "content": "How do I iterate over a dictionary in Python?"}
    ],
    max_tokens=500,
    temperature=0.7
)

print(response.choices[0].message.content)
```

### JavaScript / TypeScript

```bash
npm install openai
```

```typescript
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function ask(question: string): Promise<string> {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a technical assistant.' },
      { role: 'user', content: question }
    ],
    max_tokens: 500
  });

  return response.choices[0].message.content ?? '';
}
```

### The most important parameters

| Parameter | Description | Typical values |
|-----------|-------------|----------------|
| `model` | Model to use | `gpt-4o`, `claude-3-5-sonnet-20241022` |
| `temperature` | Randomness of the response | 0 (deterministic) to 1 (creative) |
| `max_tokens` | Maximum length of the response | 256–4096 depending on the case |
| `top_p` | Nucleus sampling, an alternative to temperature | 0.9–1.0 |
| `presence_penalty` | Penalises repeating topics | 0–2 |

## Streaming: real-time responses

Nobody wants to wait 10 seconds for the whole answer to appear at once. **Streaming** shows tokens as they are generated, just like ChatGPT.

### Streaming in Python

```python
from openai import OpenAI

client = OpenAI()

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Write a summary of the most used design patterns in Python."}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

### Streaming in a REST API with FastAPI

```python
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from openai import OpenAI

app = FastAPI()
client = OpenAI()

@app.get("/chat")
async def chat_stream(prompt: str):
    def generate():
        stream = client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": prompt}],
            stream=True
        )
        for chunk in stream:
            content = chunk.choices[0].delta.content
            if content:
                yield f"data: {content}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(generate(), media_type="text/event-stream")
```

On the frontend, you can consume this stream with the browser's `EventSource` API or with `fetch` and `ReadableStream`.

## Function calling: connecting the LLM with your code

**Function calling** (or tool use) is one of the most powerful features of modern LLMs. It lets the model request the execution of functions you define, with the parameters it extracts from the context itself.

### Use case: checking the weather

```python
import json
from openai import OpenAI

client = OpenAI()

# 1. Define the tools available to the model
tools = [
    {
        "type": "function",
        "function": {
            "name": "get_weather",
            "description": "Gets the current weather for a city",
            "parameters": {
                "type": "object",
                "properties": {
                    "city": {
                        "type": "string",
                        "description": "City name, for example 'Madrid'"
                    },
                    "unit": {
                        "type": "string",
                        "enum": ["celsius", "fahrenheit"],
                        "description": "Temperature unit"
                    }
                },
                "required": ["city"]
            }
        }
    }
]

def get_weather(city: str, unit: str = "celsius") -> dict:
    # This is where the real call to a weather API would go
    return {"city": city, "temperature": 22, "unit": unit, "condition": "Sunny"}

# 2. First call: the model decides whether it needs to use the function
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "What's the weather like in Barcelona?"}],
    tools=tools,
    tool_choice="auto"
)

message = response.choices[0].message

# 3. If the model wants to call the function, we execute it
if message.tool_calls:
    tool_call = message.tool_calls[0]
    args = json.loads(tool_call.function.arguments)
    result = get_weather(**args)

    # 4. We send the result back to the model
    final_response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "What's the weather like in Barcelona?"},
            message,
            {
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": json.dumps(result)
            }
        ]
    )
    print(final_response.choices[0].message.content)
```

This pattern is the basis of **agents**: systems that combine an LLM with external tools to solve complex tasks.

## Managing conversation history

LLMs are **stateless** by nature. To keep a conversation coherent, you must send the whole history on every call.

```python
class ConversationManager:
    def __init__(self, system_prompt: str):
        self.messages = [{"role": "system", "content": system_prompt}]
        self.client = OpenAI()

    def chat(self, user_message: str) -> str:
        self.messages.append({"role": "user", "content": user_message})

        response = self.client.chat.completions.create(
            model="gpt-4o",
            messages=self.messages,
            max_tokens=1000
        )

        assistant_message = response.choices[0].message.content
        self.messages.append({"role": "assistant", "content": assistant_message})
        return assistant_message

    def clear(self):
        """Resets the conversation while keeping the system prompt."""
        self.messages = [self.messages[0]]
```

### Managing the context window

Models have a token limit per call. If the conversation gets very long, you will have to truncate the history. Common strategies:

- **FIFO**: remove the oldest messages when the limit is exceeded.
- **Summary**: use the model itself to summarise earlier turns before discarding them.
- **Embeddings + search**: store all messages in a vector database and retrieve only the most relevant ones.

## Recommended libraries and frameworks

### For Python

- **`openai`**: official SDK. Always up to date with the latest features.
- **`anthropic`**: official SDK for Claude.
- **`langchain`**: high-level framework for building chains and agents. Very complete but with a learning curve.
- **`llamaindex`**: specialised in RAG (Retrieval-Augmented Generation) and document management.
- **`litellm`**: abstraction layer that unifies the API of more than 100 LLM providers behind an OpenAI-compatible interface.

### For JavaScript / TypeScript

- **`openai`**: official SDK with native TypeScript support.
- **`@anthropic-ai/sdk`**: Anthropic's official SDK.
- **`langchain`**: also available for JS/TS.
- **`ai` (Vercel AI SDK)**: excellent for integrating LLMs into Next.js applications with native streaming support.

## Common mistakes and how to avoid them

### 1. Not handling rate limit errors

APIs have requests-per-minute limits. Implement **exponential backoff** for retries:

```python
import time
import random
from openai import RateLimitError

def call_with_retry(client, messages, max_retries=5):
    for attempt in range(max_retries):
        try:
            return client.chat.completions.create(
                model="gpt-4o",
                messages=messages
            )
        except RateLimitError:
            if attempt == max_retries - 1:
                raise
            wait_time = (2 ** attempt) + random.random()
            time.sleep(wait_time)
```

### 2. Hardcoding the API key

Never include your API key in the source code. Use environment variables:

```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
```

### 3. Not measuring token usage

Every API call has a cost. Always monitor usage:

```python
response = client.chat.completions.create(...)
print(f"Tokens used: {response.usage.total_tokens}")
print(f"Estimated cost: ${response.usage.total_tokens * 0.000005:.4f}")
```

### 4. Prompts that are too vague

The more specific and structured your prompt, the better the results. Instead of "extract the data", use "extract the following fields in JSON format: name, email, phone. If a field is not present, use null".

### 5. Trusting the output blindly

LLMs can hallucinate. Always validate the output format (especially if you expect JSON) and consider using tools such as `pydantic` for structured parsing.

## Conclusion

Integrating an LLM into your application is simpler than it seems, but doing it well requires attention to details such as history management, error handling and cost monitoring. Start with a basic call, add streaming to improve the user experience, and when you need the model to interact with your system, explore function calling.

In the following posts we'll talk about how to run models locally with Ollama, how to dramatically improve your prompts with prompt engineering techniques and how to build RAG systems to give your LLMs contextual memory.
