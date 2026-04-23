---
title: "The Council of Specialists / 专家议会"
title_en: "The Council of Specialists"
concept: "Mixture of Experts (MoE)"
concept_cn: "混合专家模型"
category: "moe"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [moe, mixture-of-experts, sparsity, efficiency]
---

# The Council of Specialists / 专家议会

> *"The wise ruler does not ask every advisor about every problem. He asks the right advisor about the right problem."*

## The Story

The Emperor of Qin ruled a vast and diverse empire. His court had a thousand advisors, each expert in a different domain: agriculture, law, military strategy, medicine, engineering, diplomacy, astronomy, and commerce.

In the early years, the Emperor consulted all thousand advisors for every decision. "Your Majesty," the Grand Chancellor finally intervened, "you are wasting their time and yours. When planning a military campaign, the agricultural advisors have nothing useful to say. When reforming the tax code, the military strategists are irrelevant."

"But how do I know which advisors to consult?" the Emperor asked.

"Create a Council of Specialists," the Chancellor proposed. "For each problem, select only the advisors whose expertise is relevant. Let a learned gatekeeper examine the problem and decide which doors to open."

The Emperor established the system. When a question arrived, the gatekeeper—a trained neural network of bureaucrats—would activate only the relevant specialists. A question about crop rotation would summon the agricultural and meteorological advisors. A question about border defense would summon the military and diplomatic advisors.

"This is brilliant," the Emperor observed. "I have the knowledge of a thousand advisors, but I only pay for the ten I actually use."

"Exactly," the Chancellor nodded. "The Council has vast capacity, but sparse activation. The total wisdom is enormous; the cost of each consultation is small."

## What This Fable Is About

This fable is about **Mixture of Experts (MoE)**—a neural network architecture where only a subset of parameters ("experts") is activated for each input.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Thousand advisors | Total parameters (e.g., 1.8T) | Large total model capacity |
| Consulting all advisors | Dense model | All parameters active for every input |
| Council of Specialists | MoE layer | Multiple expert networks |
| Gatekeeper | Router / gating network | Decides which experts to activate |
| Activating relevant advisors | Sparse activation | Only k experts active per token |
| Paying for ten instead of thousand | Compute efficiency | FLOPs scale with active parameters, not total |

### Further Reading

- [Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer (Shazeer et al., 2017)](https://arxiv.org/abs/1701.06538)
