---
title: "The Alchemist's Formula / 炼金术士的配方"
title_en: "The Alchemist's Formula"
concept: "Scaling Laws"
concept_cn: "缩放定律"
category: "scaling"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [scaling-laws, compute, parameters, data]
---

# The Alchemist's Formula / 炼金术士的配方

> *"If you know the recipe, you can predict the taste before you cook."*

## The Story

In the Grand Academy of Alchemy, there was a debate that had raged for centuries. When creating a homunculus—a thinking construct of clay and starlight—what mattered more: the quality of the clay, the amount of starlight, or the time spent in the furnace?

Some alchemists believed in the Clay Hypothesis: use the finest clay, the most intricate structure, and the homunculus would be brilliant regardless of other factors. Others believed in the Starlight Hypothesis: flood the construct with energy during its awakening, and it would reach heights undreamed of.

Then came Alaric the Measurer. He did not theorize. He built hundreds of homunculi—small ones and large ones, with little starlight and with much, baked briefly and baked long. And he recorded everything.

After decades of experiments, Alaric discovered a pattern. When he plotted the homunculi's intelligence against the resources used, the points did not scatter randomly. They formed a smooth curve—a power law. Double the starlight, and intelligence increased by a predictable factor. Double the clay, and intelligence increased by a different but equally predictable factor.

"There is a Formula," Alaric announced. "Not a recipe for building one homunculus, but a law that governs all of them. If you tell me how much clay, starlight, and time you have, I can tell you—before you even begin—how intelligent your construct will be."

The Academy was skeptical. "If your Formula is correct, can you predict the intelligence of a homunculus ten times larger than any we have built?"

Alaric calculated. "Yes. It will achieve this score." He wrote a number and sealed it in an envelope.

Years later, when the Academy finally built that colossal homunculus, they opened the envelope. Alaric's prediction was correct to within three percent.

"But your Formula has a dark implication," the Grand Alchemist noted. "If intelligence follows a power law, then diminishing returns are inevitable. Each doubling of resources yields less improvement than the last."

"Yes," Alaric agreed. "But the power law also tells us something hopeful: the returns may diminish, but they do not stop. There is no ceiling in the formula—only a slope that flattens."

## What This Fable Is About

This fable is about **Scaling Laws**—the empirical power-law relationships between model performance, parameter count, training data size, and compute budget.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Clay | Model parameters (N) | Number of trainable weights |
| Starlight | Training data (D) | Number of tokens in training corpus |
| Furnace time | Compute (C) | FLOPs = 6ND (for standard training) |
| Power law curve | Scaling law L(N,D,C) | Performance ∝ N^(-α), D^(-β), C^(-γ) |
| Prediction envelope | Extrapolation | Using fitted power law to predict larger models |
| Diminishing returns | Power law exponents | α, β, γ ≈ 0.05-0.1 (shallow but persistent) |
| No ceiling | No known asymptote | Performance keeps improving with scale |

### Further Reading

- [Scaling Laws for Neural Language Models (Kaplan et al., 2020)](https://arxiv.org/abs/2001.08361)
