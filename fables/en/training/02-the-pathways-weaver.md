---
title: "The Pathways Weaver / 路径编织者"
title_en: "The Pathways Weaver"
concept: "Pathways / PaLM"
concept_cn: "Pathways 系统与 PaLM"
category: "training"
difficulty: "advanced"
author: "llm-fables"
created: "2026-04-23"
tags: [palm, pathways, google, distributed-training, scaling]
---

# The Pathways Weaver / 路径编织者

> *"The strongest fabric is not woven from a single thread, but from thousands interwoven simultaneously."*

## The Story

In the heyday of the Weaving Kingdom, all looms were independent. Each machine was operated by a single craftsman, producing one bolt of cloth. To make a complex dragon robe required stitching together dozens of bolts—seams always showed imperfections.

Google's engineers wanted to weave a "seamless celestial garment"—a giant golem requiring thousands of looms working together. But traditional methods faced a fundamental problem: each loom worked in its own workshop, and transporting半成品 between looms wasted enormous time.

Then they invented the "Pathways Weaving System."

This was not connecting many small looms in series, but placing all looms side by side, letting them work simultaneously on the same enormous frame. Each loom no longer produced an independent bolt, but was responsible for one region of the celestial garment. When a loom needed a certain color thread, it didn't fetch it from a warehouse—it sent a request to the "Pathways Network," which instantly delivered the thread from the nearest storage point.

Even more remarkably, the system could dynamically adjust. If a loom jammed, its work was automatically redistributed to surrounding looms. If a region needed finer weaving, the system concentrated more looms there.

"Isn't this just many machines working together?" observers asked.

"No," the system designers said. "The key is the 'single fabric' illusion. To the end user, they see not the拼接产物 of thousands of machines, but a single seamless cloth. Thousands of machines, one fabric. That is the essence of Pathways Weaving."

With this system, they wove the largest golem of its time—Palm, with fifty-four billion knowledge crystals. It was not the largest (later colossi surpassed it), but it was the first to prove "Pathways Weaving" feasible.

## What This Fable Is About

This fable is about **Google's Pathways system and PaLM (540B)**.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Independent looms | Traditional distributed training | Each device computes independently, frequent parameter sync |
| Celestial garment | Single large-scale model | One unified model, not an ensemble of small models |
| Pathways Weaving System | Pathways | Google's next-gen ML system supporting async multi-controller |
| Side by side simultaneous work | Data/model parallelism | Thousands of TPUs training one model simultaneously |
| Pathways Network delivering thread | High-performance network + compiler | Pathways automatically handles data transfer and scheduling |
| Dynamic adjustment | Elastic computation | Automatically redistributes tasks when devices fail |
| Single fabric illusion | Unified abstraction layer | Developers see one giant accelerator, not thousands of devices |
| Palm | PaLM (540B) | First large-scale LLM trained on Pathways |

### Further Reading

- [PaLM: Scaling Language Modeling with Pathways (Chowdhery et al., 2022)](https://arxiv.org/abs/2204.02311)
