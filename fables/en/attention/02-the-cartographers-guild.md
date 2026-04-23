---
title: "The Cartographer's Guild / 制图师公会"
title_en: "The Cartographer's Guild"
concept: "Multi-Head Attention"
concept_cn: "多头注意力"
category: "attention"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [attention, multi-head, transformer, parallelism]
---

# The Cartographer's Guild / 制图师公会

> *"No single map can capture a territory. You need many cartographers, each with their own perspective."*

## The Story

The Kingdom of Veridia employed a single Royal Cartographer to map its territories. He was excellent at drawing political boundaries—borders between provinces, roads between cities, rivers as dividing lines. His maps were precise, authoritative, and utterly insufficient.

When the Navy requested sea charts, the Royal Cartographer gave them political maps with coastlines. When merchants needed trade route optimization, he gave them the same maps with roads highlighted. When generals needed terrain analysis for battle planning, they received... political maps with slightly different colors.

"Your maps are not wrong," the Admiral complained. "But they are always the same perspective. We need someone who sees the world through the lens of ocean currents, not borders."

The King, reluctantly, established the Cartographer's Guild. He hired not one but eight cartographers, each with a distinct specialty:

The **Political Cartographer** mapped borders and jurisdictions.
The **Nautical Cartographer** mapped currents, depths, and harbors.
The **Economic Cartographer** mapped trade flows and resource distribution.
The **Military Cartographer** mapped terrain, elevation, and strategic positions.
The **Cultural Cartographer** mapped languages, religions, and customs.
The **Temporal Cartographer** mapped seasonal changes and historical shifts.
The **Geological Cartographer** mapped fault lines, minerals, and soil types.
The **Social Cartographer** mapped networks of influence and relationships.

Each received the same raw survey data. Each produced a different map. And when the King spread all eight maps on his table and looked at them together, he saw his kingdom as no single perspective could reveal it.

"This is expensive," the Treasurer objected. "Eight salaries, eight workshops, eight sets of instruments."

"But each map is smaller," the Guild Master replied. "The Royal Cartographer made one enormous map trying to capture everything. Our eight specialists each make a focused map. The total ink is the same. And more importantly, when we need a nautical chart, we only consult the Nautical Cartographer. We don't unfold the entire guild."

## What This Fable Is About

This fable is about **Multi-Head Attention**—running multiple attention mechanisms ("heads") in parallel, each learning different aspects of token relationships.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Royal Cartographer | Single attention head | One perspective, limited expressiveness |
| Eight cartographers | Eight attention heads | Each head learns a different relationship pattern |
| Same raw survey data | Same input embeddings | All heads receive identical input |
| Different maps | Different attention patterns | Each head produces different Q/K/V projections |
| Spreading maps together | Concatenation + projection | h₁⊕h₂⊕...⊕h₈ × W_O |
| Total ink is the same | Fixed total dimension | d_model = h × d_k; more heads = smaller per-head dim |
| Consulting only one cartographer | Sparse computation (inference) | Not all heads are equally active for all inputs |

### Why This Story?

Multi-head attention is crucial because:
- Different heads specialize in different linguistic phenomena (syntax, coreference, semantic roles)
- It provides multiple "perspectives" on the same input
- The parallelism is computationally efficient on modern hardware

### Further Reading

- [Attention Is All You Need (Vaswani et al., 2017)](https://arxiv.org/abs/1706.03762)
