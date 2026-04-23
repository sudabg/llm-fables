---
title: "Attention & Transformer"
---

# 🔦 Attention & Transformer

> 现代大语言模型的基石。没有注意力机制，就没有 GPT。

Transformer 架构自 2017 年提出以来，彻底改变了自然语言处理的范式。Attention 机制让模型能够"看到"输入序列中任意两个位置之间的关系，摆脱了 RNN 的顺序计算瓶颈。

## 本分类寓言

| 寓言 | 概念 | 难度 | 核心洞察 |
|------|------|------|----------|
| [灯塔网络 / The Lighthouse Network](01-the-lighthouse-network) | Self-Attention | 🟡 中级 | 每个词都在问"谁和我有关" |
| [制图师公会 / The Cartographer's Guild](02-the-cartographers-guild) | Multi-Head Attention | 🟡 中级 | 多个专家同时从不同角度分析 |
| [蒙面书记官 / The Masked Scribe](03-the-masked-scribe) | Masked Language Model | 🟢 初级 | 遮盖文字让模型学会预测 |
| [绳结编织者 / The Rope Weaver](04-the-rope-weaver) | RoPE | 🔴 高级 | 用旋转编码位置信息 |

## 为什么从 Attention 开始？

Attention 是理解一切后续概念的起点：
- 没有 Attention，就没有 Transformer
- 没有 Transformer，就没有 GPT、LLaMA、Claude
- Scaling Laws、MoE、RLHF 都建立在 Transformer 之上

> *"Attention is all you need."* —— Transformer 论文标题
