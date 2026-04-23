---
title: "The Eightfold Gate / 八重门"
title_en: "The Eightfold Gate"
concept: "Mixtral 8x7B"
concept_cn: "Mixtral 八专家架构"
category: "moe"
difficulty: "intermediate"
author: "llm-fables"
created: "2026-04-23"
tags: [mixtral, moe, sparse, open-source]
---

# The Eightfold Gate / 八重门

> *"Eight paths lie before you, but you may walk only two. Choose wisely."*

## The Story

In the Temple of All Knowledge, there stood the Eightfold Gate—a structure with eight identical doorways, each leading to a chamber of wisdom. Pilgrims seeking answers would approach the gate, and a mystical mechanism would select which two doorways to open.

"Why only two?" a young pilgrim asked the High Priest. "Surely more knowledge is better."

"The Eightfold Gate is a paradox," the priest explained. "Each chamber contains the knowledge of a master scholar. Together, the eight chambers hold more wisdom than any single mind could contain. Yet opening all eight at once would overwhelm the seeker. The gate's magic selects the two most relevant chambers for each question, ensuring the answer is both comprehensive and digestible."

"And what if the wrong two are chosen?"

"The mechanism learns. Each time a pilgrim receives an unsatisfactory answer, the gate adjusts its selection algorithm. Over time, it becomes uncannily accurate at matching questions to the right chambers."

The Temple became famous throughout the land. Philosophers marveled at how a structure with eight chambers could answer questions with the speed of a two-chamber shrine, yet with the depth of an eight-chamber library.

"This is the secret of the Eightfold Gate," the High Priest concluded. "It is not the size of the library that matters, but the precision of the librarian."

## What This Fable Is About

This fable is about **Mixtral 8x7B** (Mistral AI, 2023)—an MoE model with 8 experts (7B parameters each), where 2 experts are activated per token. Total parameters: 47B; active parameters per token: ~13B.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Eight doorways | 8 experts | Each expert is a 7B parameter network |
| Opening only two | Top-2 routing | Only 2 experts activated per token |
| Total wisdom of eight | Total parameters | 8 × 7B = 56B (shared + experts) |
| Speed of two-chamber shrine | Active compute | ~13B parameters active per token |
| Mystical mechanism | Router network | Trained to select best experts per input |
| Adjusts when wrong | Load balancing + auxiliary loss | Training ensures experts are used effectively |

### Further Reading

- [Mixtral of Experts (Jiang et al., 2024)](https://arxiv.org/abs/2401.04088)
