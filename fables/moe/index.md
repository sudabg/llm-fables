---
title: "Mixture of Experts"
---

# 🧠 Mixture of Experts

> 不是让所有专家同时工作，而是让每个问题找到对的专家。

MoE（混合专家模型）是突破 LLM 规模瓶颈的关键技术。其核心洞察是：模型的总参数量可以很大（如 1.8T），但每次前向传播只激活一小部分（如 47B），这样既保持了模型容量，又控制了计算成本。

## 本分类寓言

| 寓言 | 概念 | 难度 | 核心洞察 |
|------|------|------|----------|
| [专家议会 / The Council of Specialists](01-the-council-of-specialists) | MoE Overview | 🟡 中级 | 稀疏激活 = 大容量 + 低成本 |
| [八重门 / The Eightfold Gate](02-the-eightfold-gate) | Mixtral 8x7B | 🟡 中级 | 8 个专家，每次选 2 个 |
| [交换机 / The Switchboard](03-the-switchboard) | Switch Transformer | 🔴 高级 | 路由机制决定专家选择 |

## MoE 的核心矛盾

- **容量 vs 成本**：总参数可以巨大，但激活参数保持恒定
- **负载均衡**：如何确保每个专家都被合理使用，不闲置也不过载
- **通信开销**：专家分布在不同设备上时的数据传输成本

> *"群体的智慧不在于所有人同时说话，而在于每个人在恰当的时机说恰当的话。"*
