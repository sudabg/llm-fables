---
title: "The Extended Canvas / 延展画布"
title_en: "The Extended Canvas"
concept: "Long Context / KV Cache"
concept_cn: "长上下文/KV缓存"
category: "memory"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [long-context, kv-cache, memory, context-window]
---

# The Extended Canvas / 延展画布

> *"The artist's limit is not imagination, but the size of the canvas."*

## The Story

At the Academy of Painting, all students initially worked on standard-sized canvases. These were sufficient for portraits, landscapes, still lifes—the vast majority of daily work.

But when students attempted grander themes, the standard canvas became a prison. A historian wanted to paint a scroll depicting the Hundred Years' War, showing dozens of battles, hundreds of figures, across generations. The standard canvas could not contain it.

The initial solution was "segmentation": cutting the long scroll into pieces, painting each separately, then joining them. But seams were visible. Viewers lost immersion at the joints—a character's clothing changed between segments because the painter forgot earlier details.

Then a painter named Kay invented a new material: the Extended Canvas. It could stretch as far as needed—the painter wanted it ten meters long, it stretched ten meters. And it had a magical property: when adding new brushstrokes anywhere, the canvas automatically ensured harmony with all existing strokes.

"This means I can see every detail of the entire war scroll at once?" a student asked.

"Yes," Kay said. "But there is a cost. The larger the canvas, the more context you must consider with each stroke. On a standard canvas, you look only at the surrounding foot. On a hundred-meter canvas, you must ensure this stroke doesn't conflict with anything within a hundred meters."

"Isn't that exhausting?"

"So the Extended Canvas comes with an assistance system. It remembers what you've already painted, and when you paint new content, it brings relevant old content to your attention. You don't need to remember the entire hundred-meter scroll—the system remembers for you."

The historian finally completed his war scroll. Viewers could zoom from any detail to the whole, seeing all events in their causal chain. No one was interrupted by seams.

## What This Fable Is About

This fable is about **Long Context** and **KV Cache**.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Standard canvas | Short context window (2K-4K) | Early LLM context length limits |
| Hundred Years' War scroll | Long documents/code/video | Tasks requiring超长 context |
| Segmentation | Chunking | Splitting long text into blocks, losing cross-block relationships |
| Seams losing immersion | Boundary information loss | Cross-chunk dependencies destroyed |
| Extended Canvas | Long context window (100K-1M+) | Native support for ultra-long sequences |
| Assistance system | KV Cache | Stores previous tokens' Key/Value to avoid recomputation |

### Further Reading

- [Gemini 1.5 Pro with 1M context](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/)
