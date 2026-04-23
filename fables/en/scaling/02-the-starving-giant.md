---
title: "The Starving Giant / 饥饿的巨人"
title_en: "The Starving Giant"
concept: "Chinchilla (Compute-Optimal Training)"
concept_cn: "Chinchilla 最优训练"
category: "scaling"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [chinchilla, compute-optimal, training, scaling]
---

# The Starving Giant / 饥饿的巨人

> *"A giant with an empty stomach is weaker than a well-fed warrior half his size."*

## The Story

In the kingdom of Modelia, there was a tradition: when building a thinking construct, always make it as large as possible. A construct with ten billion neurons was surely better than one with one billion. A hundred billion? Even better.

The builders followed this wisdom faithfully. They constructed a Giant with seventy billion neurons—a marvel of engineering. But there was a problem: they had only enough training texts to feed a construct of seven billion neurons properly.

"It doesn't matter," the Chief Builder insisted. "A Giant is a Giant. Even half-fed, he will surpass smaller constructs."

The Giant was activated. He could recite poetry, discuss philosophy, and answer questions. But his answers were often vague, his reasoning shallow, his knowledge full of gaps. When asked to explain complex arguments, he would repeat himself. When asked for creative solutions, he would fall back on clichés.

A wandering scholar named Chin studied the Giant and diagnosed the problem: "He is starving. His brain has seventy billion neurons, but they have not been properly trained. A neuron that is never activated during training is like a muscle that is never exercised—it exists, but it contributes nothing."

"But we don't have enough texts for seventy billion neurons," the builders protested.

"Then don't build seventy billion neurons," Chin replied. "Build seven billion, and feed them ten times as well. Or better yet, find the balance. My calculations show that for any given amount of training text, there is an optimal brain size. Bigger is not always better."

He proved his point by building a Modest Construct—only seven billion neurons, but trained on the same amount of text that would have been optimal for a seventy-billion-neuron Giant. The Modest Construct outperformed the starving Giant on nearly every task.

"The lesson," Chin wrote in his treatise, "is that parameters and data must grow together. Doubling one without the other is wasteful. The optimal ratio is roughly twenty tokens per parameter. Remember this formula, and you will never starve a Giant again."

## What This Fable Is About

This fable is about **Chinchilla** (Hoffmann et al., 2022)—the discovery that most LLMs are severely undertrained (data-starved) relative to their parameter count.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Giant's size | Parameter count (N) | 70B parameters in the story |
| Amount of training texts | Training tokens (D) | Dataset size |
| Starving Giant | Undertrained model | Gopher, GPT-3, PaLM trained with ~20 tokens/param |
| Modest Construct | Compute-optimal model | Chinchilla: same compute, smaller N, more D |
| Chin's formula | Compute-optimal ratio | D_optimal ≈ 20 × N (for a given compute budget) |
| Optimal brain size | Chinchilla scaling laws | L(N,D) minimizes loss when N and D are scaled equally |

### Further Reading

- [Training Compute-Optimal Large Language Models (Hoffmann et al., 2022)](https://arxiv.org/abs/2203.15556)
