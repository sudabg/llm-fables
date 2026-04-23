---
title: "The External Library / 外置书库"
title_en: "The External Library"
concept: "RAG (Retrieval-Augmented Generation)"
concept_cn: "检索增强生成"
category: "memory"
difficulty: "beginner"
author: "llm-fables"
created: "2026-04-23"
tags: [rag, retrieval, knowledge, hallucination]
---

# The External Library / 外置书库

> *"Don't try to remember the whole city. Carry a map."*

## The Story

In the Hall of Memory, there were two types of scholars.

The first were the **Memorizers**. Through rigorous training, they carved the contents of thousands of books into their minds. When asked a question, they retrieved the answer from their memory palaces. This method was astonishingly efficient within known domains—a question asked, an answer given, before the echo faded.

But the Memorizers had a fatal weakness: hallucination. When a question touched a gap in their memory, they did not say "I don't know." Instead, they fabricated a plausible-sounding answer. They were so accustomed to immediate response that pausing to think felt like shame.

The second were the **Consultants**. They did not memorize entire books; they remembered where books were shelved. When asked a question, they first judged: do I know this for certain? If not, they walked to the library, found the relevant book, and returned with the accurate answer.

"Isn't that slow?" the Memorizers mocked. "By the time you walk to the library and back, I have answered ten questions."

"Yes, I am slow," the Consultants admitted. "But I never lie. If you ask me something I don't know, I won't fabricate—I will look it up."

Later, the kingdom passed a new law: all advice involving medicine, law, and engineering must be based on verifiable sources. The Memorizers were in trouble—their internal knowledge could not cite sources. The Consultants, accustomed to "look before answering," adapted effortlessly.

Even more remarkably, the Consultants discovered a method: they made quick-reference cards of the most-used books, organized by topic. For common questions, they didn't need to walk to the distant library—they simply flipped through their card box. This let them match the Memorizers' speed while maintaining accuracy.

"Your card box," a Memorizer asked curiously. "How many books can it hold?"

"Theoretically unlimited," the Consultant replied. "And I can add new books anytime. Can you fit new books into your brain?"

## What This Fable Is About

This fable is about **RAG (Retrieval-Augmented Generation)**.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Memorizers | Pure LLM | Relies on parametric knowledge; fast but hallucinates |
| Consultants | RAG system | Retrieves external knowledge before generating |
| Walking to library | Retrieval phase | Embedding similarity search from knowledge base |
| Fabricating answers | Hallucination | Model generates plausible but incorrect content |
| Card box | Vector database | Knowledge base chunked, encoded, and indexed |
| Adding new books | Dynamic knowledge update | No retraining needed—just update the knowledge base |

### Further Reading

- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
