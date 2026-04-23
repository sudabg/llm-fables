---
layout: home

hero:
  name: "LLM Fables"
  text: "大模型寓言"
  tagline: 用古老寓言的隐喻，理解现代 AI 的核心概念
  image:
    src: /logo.png
    alt: LLM Fables
  actions:
    - theme: brand
      text: 开始阅读
      link: /fables/attention/01-the-lighthouse-network
    - theme: alt
      text: GitHub
      link: https://github.com/sudabg/llm-fables

features:
  - icon: 🔦
    title: Attention & Transformer
    details: 自注意力、多头注意力、掩码语言建模、旋转位置编码
    link: /fables/attention/
  - icon: 📈
    title: Scaling Laws
    details: 缩放定律、Chinchilla、少样本学习、合成数据
    link: /fables/scaling/
  - icon: 🏗️
    title: Architecture
    details: 开源权重、统一思考模式、高效注意力
    link: /fables/architecture/
  - icon: 🧠
    title: Mixture of Experts
    details: 稀疏激活、Mixtral、Switch Transformer
    link: /fables/moe/
  - icon: ⚖️
    title: Alignment
    details: RLHF、InstructGPT、DPO
    link: /fables/alignment/
  - icon: 🤔
    title: Reasoning & Agents
    details: CoT、ReAct、DeepSeek-R1、工具使用
    link: /fables/reasoning/
  - icon: 💾
    title: Memory & Retrieval
    details: RAG、长上下文、KV Cache
    link: /fables/memory/
  - icon: 🔍
    title: Interpretability
    details: 柏拉图表示、单语义特征提取
    link: /fables/interpretability/
  - icon: 🔧
    title: Training
    details: 小模型训练、Pathways、分布式训练
    link: /fables/training/
---

## 关于本项目

**LLM Fables** 是一个开源教育项目，将大语言模型（LLM）的核心论文与技术概念转化为古老风格的寓言故事。每则寓言都遵循"延迟揭示"原则——读者在故事的前半段沉浸在虚构世界中，直到结尾才恍然大悟：原来这是关于 Transformer、RLHF、MoE 或 RAG 的隐喻。

### 📥 下载电子书

- [PDF 版](site/llm-fables.pdf) — 适合打印和离线阅读
- [EPUB 版](site/llm-fables.epub) — 适合电子书和手机阅读

### 如何阅读

- 按侧边栏分类浏览，从基础的 Attention 到前沿的 Reasoning Agents
- 每则寓言包含完整的故事和详细的技术注解（关键映射表）
- 难度分级：🟢 初级 | 🟡 中级 | 🔴 高级

### 核心理念

> *"模型能力是地板，理解能力才是天花板。同一个概念，套上不同的隐喻，理解可以天差地别。"*

## 目录概览

| 类别 | 篇数 | 代表寓言 |
|------|------|----------|
| Attention & Transformer | 4 | 灯塔网络（自注意力） |
| Scaling Laws | 4 | 饥饿的巨人（Chinchilla） |
| Architecture | 3 | 开放之塔（LLaMA） |
| Mixture of Experts | 3 | 八重门（Mixtral） |
| Alignment | 3 | 直道（DPO） |
| Reasoning & Agents | 5 | 纯化锤炼（DeepSeek-R1） |
| Memory & Retrieval | 2 | 外置书库（RAG） |
| Interpretability | 2 | 单语义透镜（Claude 3 特征） |
| Training | 2 | 路径编织者（PaLM） |

**总计：28 则寓言，覆盖 30+ 个 LLM 核心概念**

## 贡献

欢迎提交 PR！每则寓言需遵循 [叙事契约](https://github.com/sudabg/llm-fables/blob/main/CONTRIBUTING.md)：
1. 故事前 1/3 不暴露技术术语
2. 角色有动机和盲点
3. 错误决策带来可感知后果
4. 完整的关键映射表
5. 概念准确，简化处需标注

## 致谢

- 源知识库：[wiki-llm](https://github.com/sudabg/wiki-llm) —— LLM 核心论文知识库
- 灵感来源：[tech-fables-project](https://github.com/sudabg/web3-fables) 方法论
- 所有寓言基于真实论文与开源项目，关键映射经技术准确性校验
