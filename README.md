<div align="center">

<a id="-bringup"></a>

# Bringup

**AI 硬件开源广场 · 把想法点亮成真实产品**

从「这门生意能不能做、怎么搭、怎么算账」出发，持续维护的 AI 硬件商业化与工程实践库

**[广场官网](https://smile-xuc.github.io/bringup/) · [在线体验中心](https://smile-xuc.github.io/bringup/app/) · [139+ 开源项目雷达](https://smile-xuc.github.io/bringup/open-source.html) · [技术方案](./solutions/by-solution/) · [参与共建](./CONTRIBUTING.md)**

[![License: CC BY 4.0](https://img.shields.io/badge/Docs-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![demo-smoke](https://github.com/smile-xuc/bringup/actions/workflows/demo-smoke.yml/badge.svg)](https://github.com/smile-xuc/bringup/actions/workflows/demo-smoke.yml)
[![pages](https://github.com/smile-xuc/bringup/actions/workflows/pages.yml/badge.svg)](https://github.com/smile-xuc/bringup/actions/workflows/pages.yml)

[大网](#大网) · [广场全景](#广场全景总览) · [选型速查](#选型与算账速查) · [动手验证](#在线体验与原型验证) · [生态追踪](#生态雷达与深度原理) · [九大品类](#热门品类) · [参与贡献](#参与贡献)

</div>

<p align="center">
  <a href="https://smile-xuc.github.io/bringup/app/">
    <img src="./.github/assets/experience-preview.png" width="960" alt="Bringup 体验中心界面：一看即懂、会议纪要，以及硬件参考设计与成本账本入口。点击打开体验中心。">
  </a>
</p>

<p align="center"><sub>在硬件工程里，<b>Board Bring-up</b> 是新板打样回来第一次上电点亮的时刻。这里帮你完成一个 AI 硬件产品从商业算账、原型验证到持续迭代的 Bringup。</sub></p>

## 大网

所有 AI 硬件，都在同一张大网上。每件都可以单独使用，也可以自己连云，不必经过手机。联动起来更好。活按每个节点当时接得住什么来分：先看能力，再看忙不忙，再看该不该打断。手机是常见通道，不是必经节点；大多数手机只转发，不调度。有 AgentBox 时，前台调度和后台任务默认都在盒子上做；只有能做前台调度的手机，才把前台留在手机上。没有盒子时，各硬件也可以直接连云端模型，照样能单独用。节点掉线或忙不过来，就交到下一项接得住的节点：有盒子时一般回盒子，没有盒子时可以交给云端模型。

今天不少在售产品仍是「设备 + 手机 App」的孤岛。单独能用，往往已经是这条路；入网要的是能被调度、能和别的节点交接。品类页会分开写「今天实际怎么连」和「要入网还差什么」。

[看清这张大网](./docs/hardware-cascade.html) · [按品类往下看](#热门品类)

---

## 广场全景总览

第一次来？下面这张表是整个广场的**全部模块索引**，可按你的当前阶段直接进入：

| 广场模块 | 当前规模 | 维度 | 你能拿到什么 | 直达入口 |
|---|---|:-:|---|---|
| **九大品类商业与工程全案** | **9** 品类 × **6** 篇 = **54 篇** | 选型速查 | 市场规模、付费锚点、推荐架构、BOM 与云端算账、案例与合规 FAQ | [`solutions/by-category/`](./solutions/by-category/) |
| **跨品类技术栈与延迟实测** | **12 套**方案 + **5 路**实测 | 选型速查 | 千问 / 小智 / 主流模型对照 / 端云协同 / Harness，附毫秒级首字延迟横评 | [`solutions/by-solution/`](./solutions/by-solution/) · [`benchmark/`](./benchmark/) |
| **硬件人必读 AI 通识** | **7 篇**专题 | 选型速查 | 开放权重授权、芯片带宽与参数量、KV Cache 量化、Token 计费、蒸馏、端云切分、记忆 | [`primer/`](./primer/) |
| **在线体验与成本核账中心** | **9 路**回放 + 真跑 + 实验室 | 动手验证 | 免安装看样本回放；填自有 Key 网页真跑、实时看说对话、核对账单差额 | [打开体验中心 ↗](https://smile-xuc.github.io/bringup/app/) |
| **标准参考 Demo 与硬件路线** | **9 个** Python Demo + **3 条** ESP32 | 动手验证 | `python3 run.py` 无 Key 自动离线 mock；附 3 条 ESP32 原型 BOM 与研发预算 | [百炼参考 demo](#百炼参考-demo) · [硬件路线 ↗](https://smile-xuc.github.io/bringup/app/#/hardware) |
| **在售商业产品拆解库** | **138 款**产品卡 | 生态追踪 | 公开售价、AI 卖点、底层模型方案、商业模式，含停售/断服产品历史复盘 | [`awesome/commercial-products/`](./awesome/commercial-products/) |
| **开源硬件雷达与原理长文** | **139+** 开源项目 + **4 篇**交互页 | 生态追踪 | 可搜索筛选的 GitHub 开源硬件索引 + Personal Agent / 语音三层厚度等可视化长文 | [在线检索雷达 ↗](https://smile-xuc.github.io/bringup/open-source.html) · [深度长文](#深度原理交互长文) |

> **交叉阅读提示**：品牌商 / 产品经理建议按 **「品类」** 找市场与算账；开发者 / 架构师建议按 **「方案」** 选技术栈与跑 Demo。

---

<a id="快速开始"></a>

## 选型与算账速查

> 立项前的决策标尺：不用配环境、不用填 Key，直接查阅方案分层、收费锚点、延迟实测与硬件 AI 通识。

<a id="ai-硬件方案分层"></a>

### 1. 先判方案厚薄：AI 硬件三层模型（L1 / L2 / L3）

几乎所有 AI 硬件都以**语音**（或极简触控）做入口，背后至少有一层**意图分发 / 中控**。真正的成本和体验差距不在「有没有语音」，而在入口后面挂了多厚（查证基准：2026-10）：

| 层级 | 定义与技术特征 | 商业与授权锚点 | 典型形态 |
|---|---|---|---|
| **L1 · 交互与控制（轻量）** | 快问快答 + 设备控制；有意图路由，但**无复杂 Harness**（不跑多步规划与长任务） | 算力与逻辑薄，常见授权约 **1～10 元/台/年**（亦有 <5 元/设备终身方案） | 智能音箱、简单物联、基础语音遥控 |
| **L2 · 任务完成（Harness）** | 语音背后接本地或云端 **Agent 运行时 / Harness**，调工具、管记忆、多步推理把事办完 | 贵在「能办事」而非「能听见」；按云端用量或高级服务溢价 | Qwen Live Harness、千问办公、随身个人助理硬件 |
| **L3 · 生成与外设闭环** | 叠加生图 / 生视频等生成能力，或接打印机、机械臂等物理执行器形成「说一句 → 生成 → 落地」 | 可叠在 L1 或 L2 之上；按耗材、硬件溢价或生成额度变现 | 儿童一句话生图打印机、桌面/协作机械臂 |

**读任何 AI 硬件案例时，优先问三句**：① 入口是否语音/极简界面？ ② 有没有 Harness 完成多步任务？ ③ 有没有生成或物理输出闭环？

### 2. 13 个「能收费」亮点功能与付费锚点速查

精选覆盖 9 大品类的 13 个高价值场景——看完立判「用户为什么愿意掏钱」：

| 品类 | 亮点功能 | 一句话体验 | 付费锚点与市场跑通状态 |
|---|---|---|---|
| 📷 IPC | **自然语言找回放** | 「找昨晚小孩跳沙发那段」→ 5 秒定位 | AI 订阅 5～9.9 元/月（**已跑通**） |
| 📷 IPC | **每日 AI 精彩片段** | 自动剪出今日 30 秒家庭/宠物 vlog | 云存 + AI 套餐加值 |
| 👓 眼镜 | **一看即懂** | 看一眼菜单/药盒/路牌 → 耳机播报翻译与建议 | 硬件溢价 + 翻译功能包（探索期） |
| 👓 眼镜 | **给 AI 打电话** | 按住镜腿实时看眼前画面、边走边聊 | 旗舰档硬件溢价 |
| 🧸 玩具 | **爸妈声音陪伴** | 家长录 20 秒 → 用爸妈声音给孩子讲故事 | 硬件一次性溢价（亲情包） |
| 🧸 伴学 | **每日学情日报** | 自动汇总今日所学、情绪变化与鼓励建议 | 伴学订阅（探索期） |
| 🤖 Agent | **一句话多步编排** | 「明早七点叫我，若杭州下雨提前半小时」端云协同 | 硬件溢价（纯订阅已知难跑通） |
| 🪴 桌宠 | **情绪 → 动作联动** | 识别语气触发实体表情屏、摇头与摆手 + 陪伴日记 | 硬件买断，云端成本摊入售价 |
| 🎧 耳机 | **面对面实时同传** | 开会跨语言同传，免看屏幕边听边说 | 硬件溢价 + 可选时长 / 离线包 |
| 🎙️ 录音卡 | **一键结构化纪要** | 会后 3 分钟出摘要、决策、待办与原句回溯 | 硬件 + 按月/时长套餐（**Plaud 等已跑通**） |
| ⌚ 手表 | **红线预警 + 健康日报** | 本地红线秒级震动 + 云端睡眠/心率/血氧解读日报 | 硬件为主；海外健康会员订阅**已跑通**（WHOOP / Oura） |
| 🦾 具身 | **视觉引导机械臂** | 「把螺丝放进左边盒子」→ 腕部相机看图逐步过安全门执行 | 本体销售 + 场景集成交付 |
| 🧭 跨品类 | **[随身入口派活给 Agent](./docs/hardware-cascade.html)** | 对眼镜/耳机/录音卡说一句话，后台电脑/云端 Agent 办完推回 | Agent 订阅 / 用量额度（探索期） |

### 3. 五种语音硬件架构体感延迟实测速查

同一句语音提问下，「说完话 → 听到 AI 第一个字」的真实体感延迟对比（完整测试条件与复现脚本见 [`benchmark/`](./benchmark/)）：

| 架构路线 | 轻度问答 | 复杂推理 | 联网搜索 | 语义打断 |
|---|---:|---:|---:|:-:|
| 传统串接（ASR → LLM → TTS，阻塞式） | 5,502 ms | 9,449 ms | 7,416 ms | 不支持 |
| 流式串接（ASR → LLM → TTS，流式） | 2,473 ms | 2,846 ms | 2,980 ms | 不支持 |
| Qwen-Omni 端到端（HTTP 流式） | 1,204 ms | 1,317 ms | 1,318 ms | 支持 |
| 百炼硬件 Agent 开发平台（全双工套件） | 997 ms | 1,058 ms | 1,660 ms | 支持 |
| **Qwen-Omni Realtime（WebSocket 双工）** | **347 ms** | **375 ms** | **433 ms** | **支持** |

### 4. 硬件从业者必读 7 篇 AI 通识（[`primer/`](./primer/)）

不用算法背景，专门帮硬件 / 供应链 / 产品团队看懂方案、算对账、谈对合同：
[01 开放权重与授权](./primer/01-open-weights.md) · [02 模型规格与芯片载体](./primer/02-model-size-chips.md) · [03 KV Cache 量化](./primer/03-kv-cache-quantization.md) · [04 Token 与计费账本](./primer/04-token-billing.md) · [05 蒸馏与端侧小模型](./primer/05-distillation.md) · [06 端云协同切分](./primer/06-edge-cloud.md) · [07 上下文与长记忆](./primer/07-context-memory.md)

---

## 在线体验与原型验证

> 从零配置网页回放、BYOK 实时多模态对话，到本地三步跑通代码与第一块 ESP32 参考设计。

### 第一级 · 免安装、免 Key 浏览器秒试

打开 **[在线体验中心](https://smile-xuc.github.io/bringup/app/)**（支持手机添加到主屏幕离线回看）：

- **精选交互样板**：[👓 一看即懂](https://smile-xuc.github.io/bringup/app/#/s/02-ai-glasses.bailian/default)（识别/读字/翻译/解释，单独标出「看不清/无法确定」项） · [🎙️ 会议纪要](https://smile-xuc.github.io/bringup/app/#/s/07-recorder.bailian/default)（结构化摘要/决策/待办 + 点击定位原句 + 人工修正）
- **九大品类全链路回放**：直接查看 9 个品类的真实输入输出轨迹、单次调用成本、硬件模组需求与合规要点
- **开发者能力实验室（[`#/lab`](https://smile-xuc.github.io/bringup/app/#/lab)）**：在浏览器内免 Key 演练 Bailian CLI 命令校验、媒体证据时间线、纯语音任务编排与视觉上下文状态机（配套本地指南见 [`12-agent-capabilities.md`](./solutions/by-solution/12-agent-capabilities.md)）

### 第二级 · 填入自有 Key 浏览器真跑与核账（BYOK）

在体验中心「[我的](https://smile-xuc.github.io/bringup/app/#/me)」页填入你自己的百炼 API Key（仅保存在本机浏览器存储，直连官方接入点，不经第三方中转）：

- **单次任务真跑**：支持 `01 IPC`、`02 眼镜拍照即问`、`04 Agent 硬件`、`07 录音卡纪要`（含配合[自托管网关](./services/asr-gateway/README.md)的实时录音转写）、`08 智能手表`、`09 具身智能` 上传个人图片或短录音实跑
- **实时多模态对话（[`看说体验 #/session`](https://smile-xuc.github.io/bringup/app/#/session)）**：打开摄像头或共享屏幕，接通 `qwen3.8-omni-flash-realtime` 边看边聊；支持语音插话打断、主动条件监视（如看屏解说 / 咳嗽提醒）、到点提醒、多记忆库向量检索与中英双语切换。同一把 Key 也可直接体验 [🧸 玩具 `#/live/toy`](https://smile-xuc.github.io/bringup/app/#/live/toy)、[🪴 桌宠 `#/live/pet`](https://smile-xuc.github.io/bringup/app/#/live/pet)、[🎧 同传耳机 `#/live/earphone`](https://smile-xuc.github.io/bringup/app/#/live/earphone)
- **跑测成本账本（[`#/cost-lab`](https://smile-xuc.github.io/bringup/app/#/cost-lab)）**：导入你自己的合同单价与运行轨迹，按请求 ID 去重核算真实调用开销与账单差额

<details>
<summary><strong>展开：浏览器真跑与实时看说（#/session）详细运行边界说明</strong></summary>

- **凭证与安全**：API Key 仅存本机 `localStorage` / `sessionStorage`；HTTP 请求直发百炼官方域名；实时 Omni 会话仅在内存态发往官方 `wss` 域名的连接参数中使用 Key，不写入页面 URL、历史或导出文件；页面不加载第三方脚本。
- **前台与后台分工**：看说体验单通最长 30 分钟；主对话负责低延迟语音交互，联网事实查询、按需看图、主动条件监视（最多并行两项，如「持续报告屏幕」仅送画面、「关注咳嗽提醒」仅送声音）与到点提醒通过独立连接与播报队列异步执行，开口说话即打断当前播报。
- **重连与容错**：主连接、后台监视或看图异常断开时自动有限次重连续接（额度不足则立即停止）；单帧过大自动压缩，超时不重复盲发；页面不含本地编码后台，遇到编码委托指令会明确告知（完整桌面后台委托需在 macOS 运行 [Qwen-Live-Harness](./solutions/by-solution/11-qwen-live-harness.md)）。
- **本机多记忆库**：支持新建、切换与重命名记忆库；通话中记录长期事实（最多 128 条）与近期事项，挂断后自动整理摘要，跨会话提问结合 `text-embedding-v4` 向量与关键词时间加权检索，所有记忆与向量仅留在本机浏览器。
- **验证状态说明**：仓库自动化冒烟测试覆盖全部前端逻辑与本地 mock 服务；涉及真实云端计费与物理手机兼容性的清单见 [`internal/VERIFY_BROWSER.md`](./internal/VERIFY_BROWSER.md)。

</details>

### 第三级 · 本地三步跑通代码 & 第一块 ESP32 开发板

<a id="百炼参考-demo"></a>

- **3 条 ESP32 硬件参考设计（[`app/#/hardware`](https://smile-xuc.github.io/bringup/app/#/hardware)）**：覆盖「小智 Wi-Fi 语音终端」「ESP-Skainet 离线语音控制」「ESP32 Camera 拍照问答」的硬件链路、原型 BOM、共享研发预算与开源许可证边界。
- **9 个品类统一标准 Python Demo**：路径统一为 `solutions/by-category/<品类>/demo/bailian/`，无 Key 时执行 `python3 run.py` 自动进入离线 mock（不联网、不计费），填好 `.env` 即可切真实调用（统一规范见 [`demo-standard`](./solutions/demo-standard/README.md)）。

<details>
<summary><strong>展开查看 9 个品类的本地 Demo 路径、模型链路与在线回放入口</strong></summary>

| # | 品类 Demo 目录 | 核心模型链路 | 在线回放 / 网页真跑 |
|---|---|---|---|
| 01 | [`01-ipc/demo/bailian/`](./solutions/by-category/01-ipc/demo/bailian/) | 事件抓拍 → `qwen3.7-flash` 事件卡 → 自然语言检索 → 看护日报 | [打开 01 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/01-ipc.bailian) |
| 02 | [`02-ai-glasses/demo/bailian/`](./solutions/by-category/02-ai-glasses/demo/bailian/) | `qwen3.8-omni-flash` 看图问答 + TTS；`--realtime` 实时视频通话 | [打开 02 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/02-ai-glasses.bailian) |
| 03 | [`03-toys-companion/demo/bailian/`](./solutions/by-category/03-toys-companion/demo/bailian/) | 按键说话 + 摄像头 → `qwen3.8-omni-flash-realtime` + 动作灯光工具 | [打开 03 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/03-toys-companion.bailian) |
| 04 | [`04-agent-hardware/demo/bailian/`](./solutions/by-category/04-agent-hardware/demo/bailian/) | 端侧规则先执行 → `qwen3.8-flash` 多轮工具编排 + 断网降级 | [打开 04 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/04-agent-hardware.bailian) |
| 05 | [`05-desktop-pet/demo/bailian/`](./solutions/by-category/05-desktop-pet/demo/bailian/) | `qwen3.8-omni-flash-realtime` 表情动作同步 + `qwen3.7-flash` 记忆日记 | [打开 05 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/05-desktop-pet.bailian) |
| 06 | [`06-ai-earphone/demo/bailian/`](./solutions/by-category/06-ai-earphone/demo/bailian/) | `qwen3.8-livetranslate-flash-realtime` 实时同传字幕 + 译音 + 说话人区分 | [打开 06 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/06-ai-earphone.bailian) |
| 07 | [`07-recorder/demo/bailian/`](./solutions/by-category/07-recorder/demo/bailian/) | `qwen-audio-3.1-asr-flash-filetrans` 异步转写 → `qwen3.8-flash` 纪要 | [打开 07 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/07-recorder.bailian) |
| 08 | [`08-smart-watch/demo/bailian/`](./solutions/by-category/08-smart-watch/demo/bailian/) | 本地红线规则先判 → `qwen3.7-flash` 结构化健康日报 → 表盘卡片 | [打开 08 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/08-smart-watch.bailian) |
| 09 | [`09-embodied/demo/bailian/`](./solutions/by-category/09-embodied/demo/bailian/) | 腕部相机画面 + 指令 → `qwen3.8-flash` 逐步调用技能（过本地安全门） | [打开 09 方案页 ↗](https://smile-xuc.github.io/bringup/app/#/s/09-embodied.bailian) |

</details>

---

## 生态雷达与深度原理

> 持续追踪在售真机的商业表现、活跃开源硬件仓库与底层架构演进。

### 近期收录与能力更新

- **商业新品持续收录**：新增录音笔 [`Flowtica Scribe`](./awesome/commercial-products/by-category/07-recorder.md)、智能眼镜 [`INMO GO3`（眼镜单机 SKU）](./awesome/commercial-products/by-category/02-ai-glasses.md)、`Meta Ray-Ban Display`、`StackChan` 等商业产品卡与公开信源核对。
- **多模态实时交互演进**：体验中心 [`看说体验 #/session`](https://smile-xuc.github.io/bringup/app/#/session) 补齐主动视觉/声音双通道监视、断线无感续接、多记忆库向量检索及中英文实时切换。
- **Agent 硬件能力与工具链**：[`solutions/by-solution/`](./solutions/by-solution/) 新增 `Qwen Audio Agent`、`百炼 CLI`、`Qwen-MM-Plugins`、`Qwen-Live-Harness` 四篇开源工具导读与[能力实验室](https://smile-xuc.github.io/bringup/app/#/lab)。
- **完整演进脉络**：每次收录、价格重算与下线模型替换均记录于 [`CHANGELOG.md`](./CHANGELOG.md)。

### 两大生态追踪库

- **[138+ 在售商业产品拆解库](./awesome/commercial-products/)**：严守公开信源收录已量产/众筹达成的 AI 硬件（涵盖 OpenAI / 千问 / 豆包 / DeepSeek / 智谱等各技术栈），统一拆解定价、AI 能力、商业模式，并原位保留〔已停售 / 已断服〕产品作为避坑对标。
- **[139+ 开源 AI 硬件项目大盘](https://smile-xuc.github.io/bringup/open-source.html)**（仓库索引见 [`awesome/open-source/`](./awesome/open-source/)）：支持按语音、视觉、可穿戴、机器人、开发板等 15 个方向在线搜索与按 Star 排序，同时提供对齐九大品类的 [Markdown 精读分册](./awesome/open-source/by-category/)。

<a id="深度原理交互长文"></a>

### 把底层原理也弄明白：4 篇交互式深度长文

1. **[Personal Agent 设备，会是什么样？](https://smile-xuc.github.io/bringup/personal-agent.html)** —— 围绕闭环、审批与凭证五块积木，横向对照七家公开机制（含 OpenMausBot）。
2. **[同一句话，三种厚度：语音硬件后面到底差在哪？](https://smile-xuc.github.io/bringup/voice-agent-runtime.html)** —— 用同一句人话对比 L1 / L2 / L3 的前台对话、编排状态与后台执行。
3. **[Qwen-Omni-Realtime + Harness 多模态实时交互方案](https://smile-xuc.github.io/bringup/omni-runtime-host.html)** —— 可视化拆解模型、Runtime Host 与硬件终端各自的职责边界。
4. **[TurboQuant 解读：模型的「草稿纸」为什么会占满显存？](https://smile-xuc.github.io/bringup/kv-cache-quantization.html)** —— 用交互式滑块直观理解 KV Cache、长上下文与量化压缩。

---

## 热门品类

九大商业化方向均已补齐**统一六件套标准手册 + 可跑参考 Demo**：

| 品类 | 核心商业场景与 AI 能力 | 快速跳转 |
|---|---|---|
| **01 · [IPC / AI 视觉](./solutions/by-category/01-ipc/)** | 事件摘要、自然语言找回放、自定义告警、每日看护总结、一键成片 | [商业](./solutions/by-category/01-ipc/01-business.md) · [方案](./solutions/by-category/01-ipc/02-solution.md) · [算账](./solutions/by-category/01-ipc/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/01-ipc) |
| **02 · [AI 眼镜](./solutions/by-category/02-ai-glasses/)** | 一看即懂（视觉问答）、面对面同传、给 AI 打电话、会议听记、波导提词 | [商业](./solutions/by-category/02-ai-glasses/01-business.md) · [方案](./solutions/by-category/02-ai-glasses/02-solution.md) · [算账](./solutions/by-category/02-ai-glasses/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/02-ai-glasses) |
| **03 · [AI 玩具 / 陪伴 / 伴学](./solutions/by-category/03-toys-companion/)** | 爸妈声音克隆陪伴、每日学情日报、绘本拍照问答、口语陪练 | [商业](./solutions/by-category/03-toys-companion/01-business.md) · [方案](./solutions/by-category/03-toys-companion/02-solution.md) · [算账](./solutions/by-category/03-toys-companion/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/03-toys-companion) |
| **04 · [Agent 硬件](./solutions/by-category/04-agent-hardware/)** | 口袋助手 / 桌面 AI 盒子 / 家庭中枢：多 Agent 编排 + 端云协同降级 | [商业](./solutions/by-category/04-agent-hardware/01-business.md) · [方案](./solutions/by-category/04-agent-hardware/02-solution.md) · [算账](./solutions/by-category/04-agent-hardware/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/04-agent-hardware) |
| **05 · [桌宠](./solutions/by-category/05-desktop-pet/)** | 语音情绪与动作表情三路同步、每日记忆日记、BLE 降级对话 | [商业](./solutions/by-category/05-desktop-pet/01-business.md) · [方案](./solutions/by-category/05-desktop-pet/02-solution.md) · [算账](./solutions/by-category/05-desktop-pet/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/05-desktop-pet) |
| **06 · [AI 耳机](./solutions/by-category/06-ai-earphone/)** | 跨语言实时同传、随身语音对话、会议录音听记 | [商业](./solutions/by-category/06-ai-earphone/01-business.md) · [方案](./solutions/by-category/06-ai-earphone/02-solution.md) · [算账](./solutions/by-category/06-ai-earphone/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/06-ai-earphone) |
| **07 · [录音卡 / 会议盒子](./solutions/by-category/07-recorder/)** | 双轨/说话人分离转写 + 纪要 Agent（摘要、决策、待办与原句证据） | [商业](./solutions/by-category/07-recorder/01-business.md) · [方案](./solutions/by-category/07-recorder/02-solution.md) · [算账](./solutions/by-category/07-recorder/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/07-recorder) |
| **08 · [智能手表 / 健康可穿戴](./solutions/by-category/08-smart-watch/)** | 端侧红线预警 + 云端心率/睡眠/血氧日报解读 + 会员订阅商业化 | [商业](./solutions/by-category/08-smart-watch/01-business.md) · [方案](./solutions/by-category/08-smart-watch/02-solution.md) · [算账](./solutions/by-category/08-smart-watch/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/08-smart-watch) |
| **09 · [具身智能](./solutions/by-category/09-embodied/)** | VLA 端云协同规划 + 本地安全门校验 + 机械臂/四足/人形多本体适配 | [商业](./solutions/by-category/09-embodied/01-business.md) · [方案](./solutions/by-category/09-embodied/02-solution.md) · [算账](./solutions/by-category/09-embodied/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/bringup/app/#/c/09-embodied) |

<details>
<summary><strong>展开：单品类目录结构与全仓库文件树</strong></summary>

### 每个品类包含的标准六件套 + Demo

```text
solutions/by-category/0X-xxxx/
├── README.md        # 1 分钟读完的品类概述
├── 01-business.md   # 商业模式与市场判断（品牌商必读）
├── 02-solution.md   # 技术方案：推荐架构 + 接入步骤 + 多模型补充
├── 03-cost.md       # BOM + 云端用量 + 算账模型
├── 04-cases.md      # 脱敏案例与公开案例
├── 05-faq.md        # 客户高频问答与合规红线
└── demo/            # 最小可跑 demo（Python）
    └── bailian/     # 统一标准参考 demo：python3 run.py，无 Key 自动 mock
```

### 仓库整体目录树

```text
bringup/
├── solutions/
│   ├── README.md              # 双维度入口说明（品类 × 方案）
│   ├── by-category/           # 九大商业化品类全案（01-ipc ～ 09-embodied）
│   ├── by-solution/           # 12 套跨品类技术方案导读（千问 / 小智 / 端云 / 视频配音 / Harness …）
│   └── demo-standard/         # 参考 demo 统一标准、模板与 CI 自检；生成网页 APP 注册表与回放
├── benchmark/                 # 五种语音交互架构体感延迟实测脚本与音频样本
├── awesome/
│   ├── open-source/           # 开源项目索引（139+ 项目 HTML 大盘 + 01–09 品类精读卡）
│   └── commercial-products/   # 在售商业化产品案例卡（138+ 款公开信源产品拆解）
├── primer/                    # 硬件人 AI 通识（01–07：授权 / 规格 / KV / Token / 蒸馏 / 端云 / 记忆）
├── services/asr-gateway/      # 可选自托管 BYOK 实时会议语音网关
├── docs/                      # GitHub Pages：广场官网、开源大盘与交互式原理长文
│   ├── open-source.html       # 在线可搜索的 139+ 开源 AI 硬件项目雷达
│   └── app/                   # 在线体验中心 PWA：方案回放 + 浏览器真跑 + 硬件路线 + 成本账本
├── internal/                  # 研发验收标准、项目定位准则与质量基线档案
├── faq.md                     # 跨品类通用 FAQ
├── CHANGELOG.md               # 持续维护版本记录
└── CONTRIBUTING.md            # 贡献指南与卡片收录规范
```

</details>

---

## 参与贡献

Bringup 是一个持续迭代的开放广场，欢迎任何形式的实战补充与勘误：

| 贡献类型 | 提交位置与说明 |
|---|---|
| **新增商业产品拆解** | 在 `awesome/commercial-products/by-category/` 追加产品卡（须写明具体 AI 功能与公开信源） |
| **新增开源硬件项目** | 补充到 `awesome/open-source/by-category/` 主品类，并同步开源大盘索引 |
| **新增方案 / 实测成本** | 在 `solutions/by-solution/` 新增横切方案，或校准各品类 `03-cost.md` / `04-cases.md` |
| **新增完整品类** | 在 `solutions/by-category/` 下按统一六件套 + 标准 Demo 提交新赛道 |

详细格式约定见 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。PR 会自动运行无 Key mock 冒烟、站内死链检查及 Pages 浏览器回归测试。

## 反馈与交流

- **[GitHub Issues](https://github.com/smile-xuc/bringup/issues)**：问题反馈 / 建议 / 申请收录新品或开源仓库 / 行业经验交流
- **商业化合作交流**：新建 Issue，标题以 `[business]` 开头

## License

| 内容范围 | 许可协议 |
|---|---|
| 文档（Markdown、表格、架构图、网页文章） | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — 可自由复制、修改、商用，需署名来源 |
| 代码（`demo/`、`docs/app/`、`services/` 下的脚本与示例） | [MIT](./LICENSE) — 可自由使用，无担保 |

> **第三方协议说明**：示例中调用的第三方云服务 SDK 或上游开源框架遵循各自原厂/上游协议，具体商业集成边界见各项目卡片说明。
