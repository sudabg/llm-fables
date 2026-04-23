---
title: "The Synthetic Garden / 合成花园"
title_en: "The Synthetic Garden"
concept: "Synthetic Data Generation"
concept_cn: "合成数据生成"
category: "scaling"
difficulty: "advanced"
author: "llm-fables"
created: "2026-04-23"
tags: [synthetic-data, self-improvement, training, data]
---

# The Synthetic Garden / 合成 Garden

> *"When the natural garden runs out of seeds, grow them in a greenhouse."*

## The Story

The herbalists of Veridia faced a crisis. They had harvested every known medicinal plant in the kingdom. The forests were bare. The meadows stripped. And still, the demand for new remedies grew.

A young herbalist named Syn proposed a radical solution. "If we cannot find more plants in nature, let us create them in our greenhouses. We know the principles of growth—sunlight, soil, water. We can engineer new varieties."

The Council was horrified. "Synthetic plants? They will be artificial, flawed, useless!"

"Not if we are careful," Syn argued. "We will not grow them randomly. We will use our best existing plants as templates, crossbreed them systematically, and test each new variety against the diseases we know. Only the effective ones will enter our pharmacopeia."

She built her Synthetic Garden. Using existing plants, she generated millions of new specimens. Most were failures—toxic, inert, or unstable. But a small fraction showed genuine medicinal properties that no natural plant possessed.

"These are not replacements for nature," Syn cautioned. "They are supplements. A garden grown entirely from synthetic plants would collapse—too similar, too narrow, lacking the diversity of evolution. But a garden that mixes natural and synthetic? That is stronger than either alone."

Years later, when a plague struck Veridia, the kingdom's expanded pharmacopeia—enriched by synthetic varieties—saved thousands of lives.

## What This Fable Is About

This fable is about **Synthetic Data Generation**—using AI models to generate training data for other (or the same) AI models.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Natural plants exhausted | Real data scarcity | High-quality human-generated data is finite |
| Greenhouse | Synthetic data pipeline | Using models to generate training examples |
| Crossbreeding templates | Data augmentation / distillation | Using existing model outputs as seeds |
| Testing against known diseases | Quality filtering | Filtering synthetic data for correctness |
| Mixing natural and synthetic | Hybrid training | Combining real and synthetic data |
| Garden collapse from pure synthetic | Model collapse | Iterative self-training without fresh data degrades quality |

### Further Reading

- [Self-Instruct: Aligning Language Models with Self-Generated Instructions (Wang et al., 2023)](https://arxiv.org/abs/2212.10560)
