# docs/ — GitHub Pages 线上站点

本目录只存放对外发布的静态网页与前端回归脚本（工程验收、定位准则与阶段性走查已独立至仓库顶层 [`../internal/`](../internal/README.md)）。

## 页面构成

- [`index.html`](./index.html)：Bringup 广场官网首页（单文件 HTML，零外部字体/脚本依赖）。
- [`open-source.html`](./open-source.html)：139+ 开源 AI 硬件项目在线检索雷达（支持关键词搜索、15 类筛选与按 Star 排序）。
- [`app/`](./app/README.md)：在线体验中心 PWA（九大品类方案回放、BYOK 浏览器真跑、实时看说、能力实验室、硬件路线与成本账本）。
- **深度原理交互长文**：
  - [`hfe.html`](./hfe.html)：《专考普通人 1 分钟就能做对的小事：看懂 Google DeepMind 的《人类第一次考试》（HFE）》。用 544 道基础题说明可靠性下限评测怎样选题、成套出变体、按 family pass⁴ 计分。
  - [`lifeval.html`](./lifeval.html)：《最强 AI 离靠谱的“贴身管家”还有多远？看懂OpenAI LifeVal 背后的评测逻辑》。用 169 件日常琐事说明这套评测考什么、谁写评分表、怎样按实际结果判卷。
  - [`personal-agent.html`](./personal-agent.html)：《Personal Agent 设备，会是什么样？》
  - [`voice-agent-runtime.html`](./voice-agent-runtime.html)：《同一句话，三种厚度：语音硬件后面到底差在哪》
  - [`omni-runtime-host.html`](./omni-runtime-host.html)：《Qwen-Omni-Realtime + Harness 的多模态实时交互方案》
  - [`kv-cache-quantization.html`](./kv-cache-quantization.html)：《TurboQuant 解读：模型的“草稿纸”为什么会占满显存？》

## 浏览器回归检查

```bash
PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs \
CHROME=/path/to/chromium node docs/tools/home-smoke.mjs

PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs \
CHROME=/path/to/chromium node docs/tools/article-smoke.mjs
```

更多说明见 [`app/README.md`](./app/README.md) 与根目录 [`CONTRIBUTING.md`](../CONTRIBUTING.md)。
