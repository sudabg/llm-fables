---
title: "The Reasoning Labyrinth / 推理迷宫"
title_en: "The Reasoning Labyrinth"
concept: "Reasoning & Agents Overview"
concept_cn: "推理与智能体系统概览"
category: "reasoning"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [reasoning, agents, cot, react, tool-use]
---

# The Reasoning Labyrinth / 推理迷宫

> *"The way out of a maze is not to memorize the map, but to learn to think at every step."*

## The Story

In the City of Eternity, there was a labyrinth that constantly changed. No one could navigate it by memory—because the walls shifted every hour.

The first adventurers used "intuition": they picked a direction by feel, retreated when hitting dead ends, and tried another. This worked in simple mazes, but in the City of Eternity, adventurers often exhausted their supplies in dead ends or looped endlessly.

Then a explorer named Thorn proposed the "marking method." At every junction, he left a mark recording where he came from and why he chose that direction. If a path led nowhere, he not only retreated but wrote "this path fails because of a trap ahead." Even if he never escaped, later travelers could benefit from his marks.

But Thorn's method had a limitation: he could only think inside the maze. Outside were countless resources—maps, tools, records of other explorers—but he couldn't use them, because leaving the maze to check them forced him back to the start.

Then an explorer named Ada broke the rules. She designed "portals" in the maze: when she needed information, she could briefly teleport to a library outside, check references, and return to where she left. She could even hire assistants—when encountering a door requiring a key, she teleported to a locksmith, had a key made, and brought it back.

"Isn't this cheating?" other adventurers protested.

"No," Ada said. "The maze tests not memory but problem-solving ability. If you can use external tools during thinking, why limit yourself to the maze?"

Eventually, the administrators of the City of Eternity acknowledged Ada's achievement. They found that those who escaped were no longer those with the best memory, but those who could think, mark, and use tools.

## What This Fable Is About

This fable is about the evolution of **LLM Reasoning and Agents**—from direct generation (GPT-3) to explicit reasoning (Chain-of-Thought) to tool-using Agent systems (ReAct, Toolformer).

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Intuition method | Direct generation | Model outputs answer directly without reasoning steps |
| Marking method | Chain-of-Thought (CoT) | Explicit intermediate reasoning steps |
| Traps in dead ends | Reasoning errors | Without CoT, errors occur at some skipped step |
| Cannot leave maze | Parametric knowledge limit | Model only uses knowledge internalized during training |
| Portals | Tool use | Model calls external APIs (search, calculator, code execution) |
| Library check | Retrieval Augmentation (RAG) | Fetching information from external knowledge bases |
| Hiring locksmith | Function calling / Agent | Model invokes specialized tools for subtasks |
| Think + act | ReAct paradigm | Alternating Reasoning and Acting: think→act→observe→think |

### Further Reading

- [Chain-of-Thought Prompting Elicits Reasoning (Wei et al., 2022)](https://arxiv.org/abs/2201.11903)
- [ReAct: Synergizing Reasoning and Acting in LLMs (Yao et al., 2023)](https://arxiv.org/abs/2210.03629)
