---
title: "Scaling Laws"
---

# 📈 Scaling Laws

> 模型越大越好吗？数据更重要还是参数更重要？Scaling Laws 给出了量化答案。

Scaling Laws 是 LLM 领域最重要的实证发现之一：模型性能与计算量、参数量、数据量之间存在着可预测的幂律关系。这意味着我们可以在训练开始前就估算出模型的最终性能。

## 本分类寓言

| 寓言 | 概念 | 难度 | 核心洞察 |
|------|------|------|----------|
| [炼金术士的配方 / The Alchemist's Formula](01-the-alchemists-formula) | Scaling Laws | 🟡 中级 | 性能随规模可预测增长 |
| [饥饿的巨人 / The Starving Giant](02-the-starving-giant) | Chinchilla | 🟡 中级 | 数据和参数需要平衡 |
| [一次之书 / The Library of One Shot](03-the-library-of-one-shot) | Few-Shot Learning | 🟢 初级 | 大模型看几个例子就会 |
| [合成花园 / The Synthetic Garden](04-the-synthetic-garden) | Synthetic Data | 🔴 高级 | 用模型生成数据训练模型 |

## 为什么 Scaling Laws 重要？

Scaling Laws 让 LLM 研发从"试错"变成了"工程"：
- 训练前就能估算需要多少算力、数据、时间
- 指导资源分配：Chinchilla 法则揭示数据比参数更重要
- 为下一代模型规划提供理论依据

> *"预测就是力量。"* —— 一位炼金术士的笔记
