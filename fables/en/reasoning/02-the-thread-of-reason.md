---
title: "The Thread of Reason / 推理之线"
title_en: "The Thread of Reason"
concept: "Chain-of-Thought (CoT)"
concept_cn: "思维链提示"
category: "reasoning"
difficulty: "beginner"
author: "llm-fables"
created: "2026-04-23"
tags: [cot, reasoning, prompting, emergent]
---

# The Thread of Reason / 推理之线

> *"Answers don't leap out; they are pulled out slowly, following a thread."*

## The Story

The Logic Academy's entrance exam included a classic problem:

"An orchard has apple and pear trees. Apple trees outnumber pear trees by 15. If 8 apple and 3 pear trees are removed, the remaining apple trees are twice the remaining pear trees. How many of each were there originally?"

Most students calculated mentally and wrote down a number. But they often erred—not because they couldn't calculate, but because they jumped too fast at some step, missing a detail.

Then a student named Wei did something strange. Instead of writing the answer directly, he wrote the complete reasoning process on his answer sheet:

"Let pear trees = x, then apple trees = x+15. After removal, apple trees = x+15-8 = x+7, pear trees = x-3. Given: x+7 = 2(x-3). Solving: x+7 = 2x-6, so x = 13. Therefore: 13 pear trees, 28 apple trees."

His answer was completely correct. More remarkably, while other students frequently erred on complex problems, Wei's method almost never failed.

The Dean asked curiously: "Why write intermediate steps? Doesn't it waste time?"

"On the contrary," Wei replied. "Writing steps forces me to check each one. If I want to skip a step, I must stop and ask: 'Does this derivation really hold?' Many errors occur in the moment of 'skipping over.'"

The Dean promoted this method school-wide. He required all students to write their "thread of reason" when solving complex problems—making every mental step explicit on paper.

Results were immediate. Average correct rates improved by 40%. And this method helped most on the hardest problems—simple problems showed little difference, but multi-step reasoning problems saw crushing advantages for step-writers.

"The thread of reason," the Dean said at graduation, "is not just an exam technique but a thinking habit. It makes invisible thought processes visible, making every leap scrutinizable."

## What This Fable Is About

This fable is about **Chain-of-Thought (CoT)** prompting.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Writing answer directly | Standard prompting | Directly asking model for answer, one-step attempt |
| Writing intermediate steps | Chain-of-Thought | Adding "Let's think step by step" or examples to prompt |
| Checking each step | Self-verification | CoT lets model verify reasoning at each step |
| Skipping and erring | Reasoning leap errors | Multi-step errors often occur at skipped/approximated steps |
| Greater effect on hard problems | CoT emergence | Most significant improvement on complex tasks |
| Thread of reason | Explicit reasoning chain | Externalizing internal reasoning for tracking and correction |

### Further Reading

- [Chain-of-Thought Prompting Elicits Reasoning in LLMs (Wei et al., 2022)](https://arxiv.org/abs/2201.11903)
- [Large Language Models are Zero-Shot Reasoners (Kojima et al., 2022)](https://arxiv.org/abs/2205.11916)
