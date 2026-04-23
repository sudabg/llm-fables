---
title: "The Three-Staged Trial / 三阶段试炼"
title_en: "The Three-Staged Trial"
concept: "InstructGPT (SFT + RM + PPO)"
text_cn: "InstructGPT 三段式训练"
category: "alignment"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [instructgpt, rlhf, sft, reward-model, ppo]
---

# The Three-Staged Trial / 三阶段试炼

> *"To shape a worthy servant, first teach them the task, then teach them the taste, then let them seek your approval."*

## The Story

The Academy of Servants trained the finest assistants in the realm. Their method was legendary: a three-staged trial that transformed raw talent into refined skill.

**Stage One: The Mimicry Trial.** Apprentices were given thousands of examples of perfect service. A master servant would demonstrate how to address a lord, how to pour wine, how to respond to a request. The apprentices imitated these examples until their behavior was indistinguishable from the masters.

"But they are only copying," a critic observed. "They do not understand *why* the masters behave as they do."

"Understanding comes later," the Academy Head replied. "First, they must know *what* to do."

**Stage Two: The Judgment Trial.** The apprentices, now capable of decent service, were presented with pairs of responses to the same request. A panel of judges ranked which response was better—more helpful, more honest, more harmless. From thousands of such comparisons, the Academy distilled a "taste profile"—a mathematical model of what good service looked like.

"This taste profile," the Head explained, "is not a servant itself. It is a judge. It cannot serve, but it can evaluate."

**Stage Three: The Refinement Trial.** The apprentices were set loose in a simulated court. They served, and the taste profile judged their performance. Servants who pleased the judge were rewarded; those who displeased it were corrected. Through thousands of iterations, the servants learned not just to imitate, but to *improvise*—to generate novel responses that still satisfied the refined taste of the judge.

"The three stages work in sequence," the Head concluded. "Mimicry establishes the foundation. Judgment defines the goal. Refinement bridges the gap between them."

## What This Fable Is About

This fable is about **InstructGPT's three-stage pipeline**: Supervised Fine-Tuning (SFT) → Reward Model (RM) training → Reinforcement Learning via PPO.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Mimicry Trial | SFT (Supervised Fine-Tuning) | Train model on human demonstrations |
| Judgment Trial | Reward Model training | Train a model to predict human preference rankings |
| Taste profile | Reward Model | Predicts human preference score for any output |
| Refinement Trial | PPO (Proximal Policy Optimization) | RL algorithm that optimizes policy using reward model |
| Simulated court | RL environment | Model generates, reward model scores, PPO updates |
| Novel responses | Generalization | Model learns to generate unseen but preferred outputs |

### Further Reading

- [Training Language Models to Follow Instructions (Ouyang et al., 2022)](https://arxiv.org/abs/2203.02155)
