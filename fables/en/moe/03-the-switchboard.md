---
title: "The Switchboard / 交换机"
title_en: "The Switchboard"
concept: "Switch Transformer"
concept_cn: "Switch Transformer"
category: "moe"
difficulty: "advanced"
author: "llm-fables"
created: "2026-04-23"
tags: [switch-transformer, moe, google, scaling]
---

# The Switchboard / 交换机

> *"A single operator, routing calls to a thousand lines. The operator is simple; the lines are powerful."*

## The Story

In the early days of telephony, every call required a direct line between two points. As the network grew, this became impossible. There were not enough lines, not enough poles, not enough copper in the earth.

The solution was the Switchboard. A central operator would receive a call, examine the destination, and connect the caller to the appropriate line. One operator could serve a thousand connections—not by handling them all simultaneously, but by routing each to its proper path.

The early switchboards were mechanical. Operators physically plugged cables into sockets. They were slow, error-prone, and limited by human speed.

Then came the Automatic Switchboard. It was not intelligent—it was a simple lookup table. Given a destination number, it selected a path. No reasoning, no judgment, just: *input → lookup → route*. But because it was simple, it was fast. Because it was fast, it could handle enormous volume.

"Your switchboard has no wisdom," the old operators protested. "It does not understand the calls it routes."

"It doesn't need to," the engineer replied. "The wisdom is in the lines it connects to. My switchboard is a trillion-parameter model, but the routing decision is made by a tiny table. The routing is simple; the expertise is vast."

## What This Fable Is About

This fable is about **Switch Transformer** (Google, 2022)—simplifying the MoE router to select only one expert per token (instead of top-k), achieving massive scale (1.6T parameters) with minimal routing overhead.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Direct lines | Dense model | Every parameter active for every input |
| Switchboard operator | Router network | Decides which expert processes each token |
| Mechanical switchboard | Complex router | Early MoE with learned gating |
| Automatic switchboard | Simple lookup | Switch Transformer uses simplified routing |
| One operator, thousand lines | 1 expert per token | Switch routes each token to exactly 1 expert |
| Routing is simple, expertise vast | Router is tiny, experts are huge | Minimal compute spent on routing |

### Further Reading

- [Switch Transformers: Scaling to Trillion Parameter Models (Fedus et al., 2022)](https://arxiv.org/abs/2101.03961)
