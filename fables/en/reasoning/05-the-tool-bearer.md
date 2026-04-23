---
title: "The Tool-Bearer / 持器者"
title_en: "The Tool-Bearer"
concept: "Toolformer / Tool Use"
concept_cn: "工具学习/工具使用"
category: "reasoning"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [toolformer, tools, api, agent, self-supervised]
---

# The Tool-Bearer / 持器者

> *"The wisest scholar is not one who remembers all knowledge, but one who knows which book to consult."*

## The Story

In the Academy of Knowledge, there was a debate: should scholars memorize all knowledge?

Conservatives believed true scholars must hold all knowledge in their minds. When asked "last winter's grain yield," the scholar should instantly report the figure. When asked "the shortest route from capital to southern harbor," the scholar should instantly draw the map.

But a young scholar named Tol proposed otherwise: "Human brain capacity is limited. If I spend all energy on memorization, I have no capacity left for more important thinking. And some knowledge changes too fast—last year's yield, newest routes—memorized knowledge expires."

He proposed the "Tool-Bearer" concept. Tool-bearers don't memorize everything; they carry a toolkit: an almanac (for historical data), a nautical chart (for routes), an abacus (for complex calculations), a telescope (for distant observation). When needing information, they consult the appropriate tool; when needing calculation, they use the abacus.

"Isn't this just laziness?" conservatives accused.

"No, it's division of labor," Tol replied. "My brain excels at reasoning, judgment, creativity; the almanac excels at storing historical data; the abacus excels at numerical operations. Let each person (and tool) do what they do best; overall efficiency is highest."

Most remarkably, Tol trained students in a special ability: judging "when to use tools." He designed a self-learning training method—not giving students standard answers, but letting them decide while reading text: should I calculate this number mentally, or use the abacus? Do I know this place name, or should I check the map?

After training, students learned to naturally insert "tool invocation markers" in text. When reading "last year's grain yield," they'd automatically annotate `[consult: almanac, keyword: grain yield, year: last year]`; when encountering complex formulas, they'd annotate `[invoke: abacus, expression: ...]`.

"The highest realm of Tool-Bearing," Tol said, "is not having the best tools, but knowing the right tool to invoke at the right time."

## What This Fable Is About

This fable is about **Toolformer** (Meta, 2023)—teaching LLMs to self-learn when and how to use external API tools.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Memorizing all knowledge | Pure parametric knowledge | Model only relies on knowledge internalized during training |
| Almanac/nautical chart/abacus | External tools/APIs | Search engines, calculators, calendars, translation APIs |
| Tool-Bearer | Toolformer / Tool-augmented LLM | Model autonomously decides when to invoke external tools |
| Knowledge expires | Static parameter limitation | Model cannot know events occurring after training |
| Division of labor | Model reasons, tools handle facts | Each does what it excels at; overall exceeds single system |
| Self-learning when to use tools | Self-supervised tool learning | Uses actual tool output quality as supervision signal |
| Tool invocation markers | API call tokens | Model generates special token sequences to trigger tools |

### Further Reading

- [Toolformer: Language Models Can Teach Themselves to Use Tools (Schick et al., 2023)](https://arxiv.org/abs/2302.04761)
