import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'LLM Fables',
  description: 'Learn LLM concepts through allegorical stories',
  base: '/llm-fables/',
  lang: 'zh-CN',
  lastUpdated: true,
  ignoreDeadLinks: true,
  srcExclude: ['README.md', 'scripts/**', 'site/**', 'package.json', 'package-lock.json', 'node_modules/**'],
  themeConfig: {
    logo: '📜',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Fables', link: '/fables/attention/01-the-lighthouse-network' },
      { text: 'English', link: '/fables/en/' },
      { text: 'GitHub', link: 'https://github.com/sudabg/llm-fables' }
    ],
    sidebar: [
    {
        "text": "🔦 Attention & Transformer",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/attention/" },
            { "text": "灯塔网络", "link": "/fables/attention/01-the-lighthouse-network" },
            { "text": "制图师公会", "link": "/fables/attention/02-the-cartographers-guild" },
            { "text": "蒙面书记官", "link": "/fables/attention/03-the-masked-scribe" },
            { "text": "绳结编织者", "link": "/fables/attention/04-the-rope-weaver" }
        ]
    },
    {
        "text": "📈 Scaling Laws",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/scaling/" },
            { "text": "炼金术士的配方", "link": "/fables/scaling/01-the-alchemists-formula" },
            { "text": "饥饿的巨人", "link": "/fables/scaling/02-the-starving-giant" },
            { "text": "一次之书", "link": "/fables/scaling/03-the-library-of-one-shot" },
            { "text": "合成花园", "link": "/fables/scaling/04-the-synthetic-garden" }
        ]
    },
    {
        "text": "🏗️ Architecture",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/architecture/" },
            { "text": "开放之塔", "link": "/fables/architecture/01-the-open-tower" },
            { "text": "双思贤者", "link": "/fables/architecture/02-the-dual-minded-sage" },
            { "text": "记忆溪流", "link": "/fables/architecture/03-the-memory-stream" }
        ]
    },
    {
        "text": "🧠 Mixture of Experts",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/moe/" },
            { "text": "专家议会", "link": "/fables/moe/01-the-council-of-specialists" },
            { "text": "八重门", "link": "/fables/moe/02-the-eightfold-gate" },
            { "text": "交换机", "link": "/fables/moe/03-the-switchboard" }
        ]
    },
    {
        "text": "⚖️ Alignment",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/alignment/" },
            { "text": "对齐熔炉", "link": "/fables/alignment/01-the-alignment-forge" },
            { "text": "三阶段试炼", "link": "/fables/alignment/02-the-three-staged-trial" },
            { "text": "直道", "link": "/fables/alignment/03-the-direct-path" }
        ]
    },
    {
        "text": "🤔 Reasoning & Agents",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/reasoning/" },
            { "text": "推理迷宫", "link": "/fables/reasoning/01-the-reasoning-labyrinth" },
            { "text": "推理之线", "link": "/fables/reasoning/02-the-thread-of-reason" },
            { "text": "思行循环", "link": "/fables/reasoning/03-the-think-act-cycle" },
            { "text": "纯化锤炼", "link": "/fables/reasoning/04-the-pure-reinforcement" },
            { "text": "持器者", "link": "/fables/reasoning/05-the-tool-bearer" }
        ]
    },
    {
        "text": "💾 Memory & Retrieval",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/memory/" },
            { "text": "外置书库", "link": "/fables/memory/01-the-external-library" },
            { "text": "延展画布", "link": "/fables/memory/02-the-extended-canvas" }
        ]
    },
    {
        "text": "🔍 Interpretability",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/interpretability/" },
            { "text": "汇聚之镜", "link": "/fables/interpretability/01-the-converging-mirrors" },
            { "text": "单语义透镜", "link": "/fables/interpretability/02-the-monosemantic-lenses" }
        ]
    },
    {
        "text": "🔧 Training",
        "collapsed": false,
        "items": [
            { "text": "📑 分类概览", "link": "/fables/training/" },
            { "text": "小熔炉", "link": "/fables/training/01-the-small-forge" },
            { "text": "路径编织者", "link": "/fables/training/02-the-pathways-weaver" }
        ]
    }
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索寓言',
                buttonAriaLabel: '搜索寓言'
              },
              modal: {
                noResultsText: '未找到相关寓言',
                resetButtonTitle: '清除搜索',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    },
    editLink: {
      pattern: 'https://github.com/sudabg/llm-fables/edit/main/:path',
      text: 'Edit this page on GitHub'
    },
    lastUpdated: {
      text: 'Updated at'
    },
    docFooter: {
      prev: 'Previous Fable',
      next: 'Next Fable'
    }
  },
  head: [
    ['meta', { name: 'theme-color', content: '#66fcf1' }]
  ]
})
