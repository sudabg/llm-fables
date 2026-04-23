---
title: "直道 / The Direct Path"
title_cn: "直道"
concept: "Direct Preference Optimization (DPO)"
concept_cn: "直接偏好优化"
category: "alignment"
difficulty: "advanced"
author: "llm-fables"
created: "2026-04-23"
sources:
  - "wiki-llm/entities/dpo.md"
tags: [dpo, alignment, rlhf, preference, optimization]
---

# 直道 / The Direct Path

> *"如果知道目的地在哪，何必绕道经过评委席？"

## 故事

在智慧王国，要成为一名认证的策士，传统上必须走"三步之路"：先跟老策士学习，再当评委助理学习如何评判，最后通过评委的打分来磨练自己的策略。

这条路很有效，但也很曲折。很多学徒卡在第二步——他们在当评委助理时，逐渐忘记了自己最初想学什么。他们变成了专业的"打分者"，而不是更好的"策士"。而且，维护一个评委团需要巨额成本：需要招募大量人类专家来生成对比数据，训练一个独立的评判模型，还要不断校正评判标准的漂移。

一位名叫迪的年轻策士提出了一个大胆的想法：如果策士直接学习人类的偏好，而不经过"评委"这个中间环节呢？

她的方法很简单：收集人类对两个策略方案的直接比较（"A 比 B 好"），然后让策士调整自己，使得生成 A 的概率相对于 B 的概率增加。不需要训练一个独立的评委，不需要复杂的强化学习循环——策士直接从人类的偏好信号中学习。

"这不就是偷工减料吗？"老策士们反对，"没有评委的把关，策士会不会走偏？"

"不会，"迪说，"因为人类偏好的信号本身就足够强。当一千个人都说'A 比 B 好'时，这个统计信号已经隐含了'好策略'的定义。策士不需要通过一个代理模型来理解这个定义，他可以直接从数据中学习。"

新方法的效果令人震惊。用传统三步法需要三个月才能培养出的策士，用直道法三周就能达到同等水平。而且，因为没有评委模型的误差累积，直道法培养出的策士在某些任务上反而更准确。

"你把评委取消了，"一位老策士感叹，"不是因为评委不重要，而是因为评委的判断已经被隐含在人类的偏好数据中了。"

"是的，"迪点头，"直道不是捷径，而是发现了一条原本就存在的路。"

## 这则寓言在说什么

这则寓言讲的是 **DPO（Direct Preference Optimization）**——一种简化 RLHF 的对齐方法。

传统 RLHF 需要三步：SFT → 训练 Reward Model → PPO 优化。DPO 的洞察是：可以直接从人类偏好数据（成对比较）优化语言模型，**不需要显式训练 Reward Model**，也不需要强化学习。

### 关键映射

| 故事元素 | 技术概念 | 说明 |
|---------|---------|------|
| 三步之路 | RLHF pipeline | SFT → RM → PPO，流程复杂 |
| 评委团 | Reward Model | 需要独立训练和维护的评判模型 |
| 评委助理 | 人类标注者 | 生成 preference 数据的高成本人力 |
| 直道法 | DPO | 直接从偏好数据优化策略模型 |
| A 比 B 好 | Preference pair (y_w, y_l) | 人类标注的 winning / losing 回答对 |
| 增加 A 的概率相对于 B | Bradley-Terry + KL 约束 | DPO 的优化目标：提高偏好回答的相对对数概率 |
| 没有评委误差累积 | 端到端优化 | 避免了 RM 的近似误差和分布漂移 |
| 三周 vs 三个月 | 训练效率 | DPO 更简单稳定，训练速度快，超参少 |

### 为什么是这个故事？

DPO 是对齐技术的重大突破：

1. **去中间化**：证明了 RLHF 中的 Reward Model 可以被隐式地替代
2. **稳定性**：PPO  notoriously 难以调参，DPO 是稳定的监督学习
3. **效果相当**：在多项任务上，DPO 对齐的模型与 RLHF 效果相当甚至更优

### 延伸阅读

- [Direct Preference Optimization: Your Language Model is Secretly a Reward Model (Rafailov et al., 2023)](https://arxiv.org/abs/2305.18290)
- wiki-llm 概念原文：[[dpo]]
