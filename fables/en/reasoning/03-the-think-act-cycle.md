---
title: "The Think-Act Cycle / 思行循环"
title_en: "The Think-Act Cycle"
concept: "ReAct (Reasoning + Acting)"
concept_cn: "推理与行动交替"
category: "reasoning"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [react, agents, reasoning, tools, llm]
---

# The Think-Act Cycle / 思行循环

> *"Thinking without acting is daydreaming; acting without thinking is blind. True wisdom lies in alternating."*

## The Story

The Explorers' Association had two traditional methodologies.

The "Planners" insisted on complete route maps before departure. They studied maps, analyzed weather, calculated supplies, then executed once. Effective in familiar terrain, but in unknown regions they often failed—plans couldn't adapt to surprises.

The "Actors" advocated acting first, planning later. They made no detailed plans, improvising as problems arose. Flexible, but often wasteful—they might repeatedly probe the same dead end without stopping to assess the overall situation.

A young explorer named Rey merged both approaches, creating the "Think-Act Cycle":

Whenever encountering new situations, she first stopped to think: "Where am I? What's the goal? What do I know? What's unknown?" Then, based on her thinking, she took one **minimal action**—not trying to solve the whole problem, but acquiring one new piece of information. After acting, she observed results, thought again, and took the next minimal action.

For example, when lost:

Think: "I don't know where I am, but I know the sun is in the west."
Act: Climb the nearest tall tree to observe the sun's position.
Observe: "The sun is to my left, so I'm heading north."
Think: "The goal is east town, so I should turn right."
Act: Head east for a hundred paces.
Observe: "I see a stream; the map says it flows toward town."
Think: "Following the stream should lead me there."
...

"You move too slowly," Planners criticized.

"But you won't get lost," Rey replied. "And you won't waste three days in dead ends. Each action acquires information; each thought guides the next action. Think one step, act one step, observe one step."

Later, the Think-Act Cycle became the Association's standard training method. They found it applicable not just to exploration but to scientific research, business decisions, even daily life—any problem requiring gradual solution in uncertain environments.

## What This Fable Is About

This fable is about **ReAct (Reasoning + Acting)**—alternating between reasoning and acting in LLM agents.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Planners | Pure reasoning (CoT only) | Model thinks without acting to acquire new information |
| Actors | Pure action (Tool use only) | Blindly invokes tools without global planning |
| Think-Act Cycle | ReAct | Thought → Action → Observation → Thought → ... |
| Minimal action | Atomic tool call | One simple tool invocation per step |
| Stopping to think | Explicit reasoning step | Model writes thought process before each action |
| Observing results | Observation | Tool returns become input for next thought |
| Not getting lost | Correctness improvement | ReAct more accurate than pure CoT or pure action |

### Further Reading

- [ReAct: Synergizing Reasoning and Acting in LLMs (Yao et al., 2023)](https://arxiv.org/abs/2210.03629)
