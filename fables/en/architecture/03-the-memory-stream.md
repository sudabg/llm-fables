---
title: "The Memory Stream / 记忆溪流"
title_en: "The Memory Stream"
concept: "FlashAttention"
concept_cn: "高效注意力"
category: "architecture"
difficulty: "advanced"
author: "llm-fables"
created: "2026-04-23"
tags: [flashattention, memory, efficiency, attention]
---

# The Memory Stream / 记忆溪流

> *"The fastest way to move water is not to carry it in buckets, but to channel it directly where it is needed."*

## The Story

The ancient waterworks of Alexandria supplied the city through an elaborate system of aqueducts. Water flowed from distant hills, filled enormous cisterns, and was then distributed to households through a network of pipes.

But as the city grew, the cisterns became a bottleneck. They were vast—capable of holding millions of gallons—but filling and emptying them took enormous time and space. A new district would wait months for its cistern to be connected.

An engineer named Flash proposed a radical redesign. "Why store water in cisterns at all?" he asked. "The water is already flowing in the aqueducts. Let us build channels that carry it directly from the source to where it is needed, without ever pooling it in intermediate storage."

"But how will we manage pressure?" the old engineers protested. "Without cisterns to buffer the flow, the system will be unstable."

"We will use smaller, local buffers," Flash replied. "Instead of one massive cistern for the entire city, we use many small tanks—each serving only a neighborhood. We fill them on demand, use the water immediately, and never let them overflow."

He built his Memory Stream. Water flowed through the aqueducts, was diverted into small neighborhood tanks just long enough to be used, and then flowed onward. The total storage capacity was a fraction of the old cisterns, but the system handled peak demand far better.

"This is not just about water," Flash told the city council. "This is about how we handle any flowing resource. Memory, attention, computation—they are all streams. The old way pools them; the new way channels them."

## What This Fable Is About

This fable is about **FlashAttention**—an I/O-aware algorithm that reduces memory usage and speeds up attention computation by avoiding materialization of the full N×N attention matrix.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Massive cisterns | Full attention matrix (N×N) | Standard attention materializes entire QK^T |
| Filling/emptying cisterns | HBM read/write | Moving N×N matrices between GPU memory levels |
| Direct channels | FlashAttention tiling | Computing attention in blocks without full materialization |
| Small neighborhood tanks | SRAM buffers | On-chip memory holds only small tiles |
| Fill on demand | Online softmax | Recomputing softmax statistics block by block |
| Never overflow | Exact attention | No approximation—mathematically identical output |

### Further Reading

- [FlashAttention: Fast and Memory-Efficient Exact Attention (Dao et al., 2022)](https://arxiv.org/abs/2205.14135)
