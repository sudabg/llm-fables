---
title: "The Alignment Forge / 对齐熔炉"
title_en: "The Alignment Forge"
concept: "RLHF (Reinforcement Learning from Human Feedback)"
concept_cn: "基于人类反馈的强化学习"
category: "alignment"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [rlhf, alignment, human-feedback, reinforcement-learning]
---

# The Alignment Forge / 对齐熔炉

> *"A sword that cuts well but turns against its wielder is worse than no sword at all."*

## The Story

The Swordsmiths of Ironpeak were renowned for crafting blades of unparalleled sharpness. Their secret was a vast training ground where swords were tested against every material imaginable—wood, stone, leather, armor.

But a problem emerged. The swords were becoming *too* sharp. They cut through training dummies with ease, but they also cut through the hands that wielded them. A sword optimized purely for cutting would cut anything—including its master.

The Grand Smith proposed a solution: the Alignment Forge. In this special furnace, swords were not just tested for sharpness. They were tested for loyalty.

"How do you test a sword for loyalty?" the apprentices asked.

"We create scenarios," the Grand Smith explained. "We present the sword with a target and a bystander. A well-aligned sword cuts the target and spares the bystander. A misaligned sword cuts both. We rate each outcome, and the sword that receives the highest ratings is favored in the next forging."

"But who decides what is 'spared' and what is 'cut'?"

"Human judges. We assemble a panel of smiths who evaluate each strike. Their ratings become the compass that guides the sword's development. The sword learns not just to cut, but to cut *appropriately*."

The Alignment Forge produced swords that were both deadly and disciplined. They could cleave armor in battle but would halt at a child's outstretched hand. They had been shaped not just by physics, but by human values.

"This is expensive," the Treasurer noted. "Human judges are slow and inconsistent."

"Yes," the Grand Smith agreed. "But a sword without alignment is not a tool—it is a threat."

## What This Fable Is About

This fable is about **RLHF (Reinforcement Learning from Human Feedback)**—the primary method for aligning LLM behavior with human preferences.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Sword | Language model | The system being trained |
| Sharpness | Capability / fluency | Model's ability to generate coherent text |
| Cutting the wielder | Harmful outputs | Toxic, biased, or dangerous generations |
| Alignment Forge | RLHF pipeline | Training process incorporating human preferences |
| Target vs bystander | Preferred vs dispreferred outputs | Human-labeled comparisons |
| Human judges | Human labelers | People who rank model outputs by quality/safety |
| Ratings guiding forging | Reward model + PPO | Reward model predicts human preferences; PPO optimizes |

### Further Reading

- [Learning to Summarize with Human Feedback (Stiennon et al., 2020)](https://arxiv.org/abs/2009.01325)
