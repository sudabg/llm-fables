# LLM Fables / 大模型寓言

> 用古老寓言的隐喻，理解现代 AI 的核心概念。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-brightgreen)](https://sudabg.github.io/llm-fables/)

## 项目简介

**LLM Fables** 是一个开源教育项目，将大语言模型（LLM）的核心论文与技术概念转化为古老风格的寓言故事。每则寓言都遵循"延迟揭示"原则——读者在故事的前半段沉浸在虚构世界中，直到结尾才恍然大悟：原来这是关于 Transformer、RLHF、MoE 或 RAG 的隐喻。

**在线阅读**: [https://sudabg.github.io/llm-fables/](https://sudabg.github.io/llm-fables/)

## 内容概览

| 类别 | 篇数 | 核心概念 |
|------|------|----------|
| 🔦 Attention & Transformer | 4 | Self-Attention, Multi-Head, MLM, RoPE |
| 📈 Scaling Laws | 4 | Scaling Laws, Chinchilla, Few-Shot, Synthetic Data |
| 🏗️ Architecture | 3 | Open-Weights, Hybrid Mode, FlashAttention |
| 🧠 Mixture of Experts | 3 | MoE, Mixtral, Switch Transformer |
| ⚖️ Alignment | 3 | RLHF, InstructGPT, DPO |
| 🤔 Reasoning & Agents | 5 | CoT, ReAct, DeepSeek-R1, Toolformer |
| 💾 Memory & Retrieval | 2 | RAG, Long Context |
| 🔍 Interpretability | 2 | Platonic Representation, Monosemanticity |
| 🔧 Training | 2 | Smol Training, Pathways/PaLM |

**总计：28 则寓言，覆盖 30+ 个 LLM 核心概念**

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/sudabg/llm-fables.git
cd llm-fables

# 安装依赖
npm install

# 本地预览
npm run dev

# 构建
npm run build
```

## 叙事契约

所有寓言遵循以下原则：

1. **延迟揭示**：故事前 1/3 不暴露技术术语
2. **角色动机**：角色有自己的利益和盲点，盲点对应技术中的常见误解
3. **冲突代价**：错误决策带来可感知的后果
4. **完整映射**：每个核心设定在注解中有技术对应
5. **概念准确**：故事可以简化，但不能歪曲

## 目录结构

```
llm-fables/
├── fables/                    # 中文寓言
│   ├── attention/             # Attention & Transformer (4篇)
│   ├── scaling/               # Scaling Laws (4篇)
│   ├── architecture/          # Architecture (3篇)
│   ├── moe/                   # Mixture of Experts (3篇)
│   ├── alignment/             # Alignment (3篇)
│   ├── reasoning/             # Reasoning & Agents (5篇)
│   ├── memory/                # Memory & Retrieval (2篇)
│   ├── interpretability/      # Interpretability (2篇)
│   └── training/              # Training (2篇)
├── fables/en/                 # 英文版（待补充）
├── .vitepress/                # VitePress 配置
├── index.md                   # 首页
└── README.md
```

## 贡献指南

欢迎提交 PR！请确保：
- 遵循 [叙事契约](#叙事契约)
- 包含完整的 frontmatter（title, concept, category, difficulty, tags）
- 故事长度 1500-3000 字
- 包含关键映射表（| 故事元素 | 技术概念 | 说明 |）
- 包含延伸阅读链接

## 致谢

- 源知识库：[wiki-llm](https://github.com/sudabg/wiki-llm) —— LLM 核心论文知识库
- 方法论：[tech-fables-project](https://github.com/sudabg/web3-fables)
- 所有寓言基于真实论文与开源项目

## License

MIT
