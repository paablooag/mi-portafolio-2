---
title: "RAG: how to give LLMs memory and your own context"
description: "A practical guide to Retrieval-Augmented Generation: what it is, how it works and how to implement it with vector databases."
pubDate: 2025-04-08
author: "Pablo Alcalde García"
tags: ["rag", "llm", "ai", "vector-database", "embeddings"]
draft: false
---

One of the most frustrating limits of LLMs is that they don't know your internal documentation, your codebase or your company's specific data. You can stuff it into the context, but there are token limits and the cost skyrockets. The elegant solution to this problem is called RAG: Retrieval-Augmented Generation.

## What is RAG?

RAG is an architecture that combines two capabilities:

1. **Retrieval**: semantic search over your own knowledge base
2. **Generation**: the LLM uses what was retrieved to generate informed answers

The idea is simple: instead of putting all the documentation into the model's context, you first search for only the parts relevant to the current question, and only those parts go into the context.

The result: the model can answer questions about your own data without fine-tuning and with always up-to-date information.

## Basic architecture

```
[Your documents]
        ↓
[Chunking: split into fragments]
        ↓
[Embeddings: convert to vectors]
        ↓
[Vector Database: store vectors]
        ↓ (at query time)
[User query] → [Query embedding]
        ↓
[Similarity search in the Vector DB]
        ↓
[Prompt = query + relevant fragments] → [LLM generates answer]
```

## Key concepts

### Embeddings

Embeddings are numerical representations (vectors) of the semantic meaning of text. Texts with similar meaning produce nearby vectors in the vector space.

- "how to install dependencies" and "npm install" → very close vectors
- "paella recipe" and "sorting algorithm" → very distant vectors

### Chunking

Splitting your documents into manageable fragments. Neither too small (they lose context) nor too large (excess noise). Typical size: 300-800 tokens with 10-15% overlap.

### Vector Database

Databases specialised in similarity search:

| Database | Type | Best for |
|----------|------|----------|
| Chroma | Open source, local | Prototyping |
| Qdrant | Open source, scalable | Medium-scale production |
| Pinecone | Managed cloud | Production without managing infra |
| pgvector | PostgreSQL extension | If you already use Postgres |

## Implementation with Python

### Install dependencies

```bash
pip install langchain chromadb ollama tiktoken
```

### Load and split documents

```python
from langchain.document_loaders import DirectoryLoader, TextLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter

loader = DirectoryLoader('./docs', glob="**/*.md", loader_cls=TextLoader)
documents = loader.load()

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
    separators=["\n\n", "\n", ".", " "]
)
chunks = splitter.split_documents(documents)
```

### Create embeddings and store them

```python
from langchain.embeddings import OllamaEmbeddings
from langchain.vectorstores import Chroma

embeddings = OllamaEmbeddings(model="nomic-embed-text")

vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="./chroma_db"
)
vectorstore.persist()
```

### RAG query system

```python
from langchain.chat_models import ChatOllama
from langchain.chains import RetrievalQA
from langchain.prompts import PromptTemplate

prompt_template = """Use the following context to answer the question.
If you can't find the answer, say so explicitly.

Context:
{context}

Question: {question}
Answer:"""

llm = ChatOllama(model="llama3.2")
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=vectorstore.as_retriever(search_kwargs={"k": 4}),
    chain_type_kwargs={"prompt": PromptTemplate(
        template=prompt_template,
        input_variables=["context", "question"]
    )}
)

result = qa_chain.invoke("How do I configure authentication?")
print(result["result"])
```

## Advanced techniques

### Hybrid search
Combine vector (semantic) search with keyword search (BM25). Especially useful for exact technical terms such as function names or IDs.

### Re-ranking
After retrieving the N most similar chunks, apply a re-ranking model to order them by real relevance before passing them to the LLM.

### HyDE (Hypothetical Document Embeddings)
Generate a hypothetical answer to the question and search for documents similar to that hypothetical answer. It works surprisingly well.

## Use cases where RAG shines

- **Documentation chatbot**: technical docs, manuals, FAQs
- **Code assistant**: questions about a specific repository
- **Enterprise knowledge base**: access to internal information
- **Customer support**: answers based on product documentation

## Limitations: when NOT to use RAG

- If the knowledge fits in the context: include it directly
- For reasoning that requires the whole document: a summary needs to see everything
- For highly structured information: a relational database + SQL may be more appropriate

## Evaluating your RAG system

Key metrics (measurable with RAGAS):
- **Context Recall**: does the retriever find the relevant chunks?
- **Context Precision**: are the retrieved chunks actually useful?
- **Answer Faithfulness**: is the answer grounded in the context?
- **Answer Relevancy**: does the answer really address the question?

## Conclusion

RAG is one of the most practical techniques in today's AI ecosystem. It lets any LLM "know" about your data without fine-tuning, in an updatable way and with full control over the source of information.

With LangChain, Chroma and Ollama you can have a RAG system running locally in a few hours. Start with a small use case and scale from there.
