---
title: "The Monosemantic Lenses / 单语义透镜"
title_en: "The Monosemantic Lenses"
concept: "Scaling Monosemanticity (Claude 3 Features)"
concept_cn: "缩放单语义性"
category: "interpretability"
difficulty: "advanced"
author: "llm-fables"
created: "2026-04-23"
tags: [interpretability, monosemanticity, features, claude, circuits]
---

# The Monosemantic Lenses / 单语义透镜

> *"Inside the black box is not chaos, but countless keys—each opening only one door."*

## The Story

In the Neural Workshop, all craftsmen faced the same problem: they built golems that could answer questions perfectly, but no one knew how they thought.

A golem's brain was a network of billions of tiny crystals. When a question entered, these crystals lit up, interacted, and produced an answer. But what was each crystal lighting up for? Why? The craftsmen had no idea.

Early researchers tried statistical analysis: "When 'dog' is mentioned, which crystals usually light up?" They found some patterns, but soon discovered these crystals were not "single-meaning." One crystal lit up for "dog," also for "wolf," and for "loyalty"—what did it actually represent?

This was the polysemanticity problem: each crystal seemed to encode multiple unrelated concepts, like tangled yarn.

Then a researcher named An invented a new method. She no longer asked "what does this crystal represent?" but reversed the question: "If we force a single concept to activate in isolation, which crystals light up?" Using vast experimental data, she trained a "decomposition lens"—capable of breaking the golem's mixed signals into independent, interpretable concepts.

Through the lens, she saw breathtaking sights:

One concept corresponded to the "Golden Gate Bridge"—when the golem thought of this bridge, specific crystals lit in a specific pattern.
Another corresponded to "deceptive behavior"—when the golem processed text involving lies, another pattern emerged.
Yet another corresponded to "parentheses in legal text"—extremely specific, but real.

"These crystals are no longer tangled yarn," An said. "Each identifiable concept corresponds to a unique activation pattern. We call this a 'monosemantic feature'—one feature, one concept."

Even more remarkably, An found these features could be "edited." Increase the "Golden Gate Bridge" feature's activation, and the golem would mention the bridge more in its answers, even when questions were unrelated. Decrease the "deceptive behavior" feature's activation, and the golem became worse at identifying lies in text.

"We have found the knobs in the golem's brain," An announced. "Each knob controls one concept."

## What This Fable Is About

This fable is about **Scaling Monosemanticity**—Anthropic's research extracting interpretable features from Claude 3.

### Key Mappings

| Story Element | Technical Concept | Explanation |
|--------------|-------------------|-------------|
| Billions of crystals | Neural network activations | Hidden layer representations |
| Crystals lighting up but meaning unclear | Polysemanticity | Single neuron encodes multiple unrelated concepts |
| Decomposition lens | Sparse Autoencoder | Decomposes mixed activations into sparse, interpretable features |
| Golden Gate Bridge feature | Monosemantic feature | One feature corresponds to one specific concept |
| Deceptive behavior feature | Abstract concept feature | Includes abstract concepts like "deception" or "safety threats" |
| Adjusting activation strength | Feature intervention / activation editing | Artificially enhancing/suppressing features |
| Knobs in the golem's brain | Interpretability and controllability | Understanding and controlling model internals |

### Further Reading

- [Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 (Anthropic, 2024)](https://www.anthropic.com/research/scaling-monosemanticity)
