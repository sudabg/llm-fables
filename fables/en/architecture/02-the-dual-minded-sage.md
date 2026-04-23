---
title: "The Dual-Minded Sage / 双思贤者"
title_en: "The Dual-Minded Sage"
concept: "Hybrid Thinking Mode (Qwen3 / System 1&2)"
concept_cn: "混合思考模式"
category: "architecture"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [hybrid-thinking, system1, system2, qwen3, reasoning]
---

# The Dual-Minded Sage / 双思贤者

> *"The mind that thinks fast and the mind that thinks slow are not enemies—they are partners."*

## The Story

In the School of Philosophy, there were two rival approaches to wisdom.

The **Swift Sages** believed in intuition. They trained students to respond immediately, trusting their gut instincts. "A mind that hesitates is a mind that doubts," they taught. "The first thought is often the truest."

The **Deep Sages** believed in deliberation. They trained students to pause, analyze, and reason step by step. "Intuition is pattern-matching," they countered. "True wisdom requires structured thought."

For centuries, the two schools were at odds. Students had to choose: be swift or be deep. No one could be both.

Then a philosopher named Qwen proposed a synthesis. He trained his students in a dual mode. When asked a simple question—"What is the capital of France?"—they answered swiftly, using intuition. When asked a complex problem—"Prove that no three positive integers a, b, and c satisfy aⁿ + bⁿ = cⁿ for n > 2"—they switched to deep mode, reasoning step by step.

"But how do they know which mode to use?" skeptics asked.

"They learn to judge the complexity of the question," Qwen explained. "Just as a skilled carpenter knows instinctively whether a task requires a quick hammer blow or careful measurement, our students learn to assess whether a question demands swift or deep processing."

The results were remarkable. Qwen's students were faster than the Deep Sages on simple tasks and more accurate than the Swift Sages on complex ones. They had, in essence, two minds in one body—and the wisdom to choose between them.

## What This Fable Is About

This fable is about **Hybrid Thinking Modes** in modern LLMs (e.g., Qwen3)—the ability to switch between fast, intuitive generation (System 1) and slow, deliberate reasoning (System 2).

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Swift Sages | System 1 / fast generation | Direct token prediction, no explicit reasoning |
| Deep Sages | System 2 / slow reasoning | Chain-of-thought, step-by-step analysis |
| Dual mode | Hybrid architecture | Model can switch between fast and slow modes |
| Judging complexity | Adaptive routing | Model learns to select appropriate mode per query |
| Two minds in one | Single model, dual behavior | Same weights, different inference paths |

### Further Reading

- [Thinking, Fast and Slow (Kahneman, 2011)](https://en.wikipedia.org/wiki/Thinking,_Fast_and_Slow)
- Qwen3 Technical Report (2025)
