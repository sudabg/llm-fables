---
title: "Reasoning & Agents"
---

# 🤔 Reasoning & Agents

> 从"背答案"到"会思考"，从"封闭系统"到"能用工具的行动者"。

Reasoning 和 Agents 是当前 LLM 最前沿的方向。Chain-of-Thought 让模型学会"慢慢想"，ReAct 让模型学会"边想边做"，DeepSeek-R1 证明纯强化学习就能诱导复杂推理，Toolformer 让模型学会自己调用 API。

## 本分类寓言

| 寓言 | 概念 | 难度 | 核心洞察 |
|------|------|------|----------|
| [推理迷宫 / The Reasoning Labyrinth](01-the-reasoning-labyrinth) | Reasoning Overview | 🟡 中级 | 从直接生成到显式推理 |
| [推理之线 / The Thread of Reason](02-the-thread-of-reason) | Chain-of-Thought | 🟢 初级 | 逐步思考显著提升准确率 |
| [思行循环 / The Think-Act Cycle](03-the-think-act-cycle) | ReAct | 🟡 中级 | 思考与行动交替进行 |
| [纯化锤炼 / The Pure Reinforcement](04-the-pure-reinforcement) | DeepSeek-R1 | 🔴 高级 | 纯 RL 自发涌现推理能力 |
| [持器者 / The Tool-Bearer](05-the-tool-bearer) | Toolformer | 🟡 中级 | 模型自学使用外部工具 |

## 从 Reasoning 到 Agent

```
直接生成 → Chain-of-Thought → ReAct → Agent
 背答案     会思考           能行动    完整身体
```

> *"模型能力是地板，Harness 质量才是天花板。"*
