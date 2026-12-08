# 造 AI 硬件的土壤：开发板 + Agent 平台

> 做一款 AI 硬件，最重复的一段是上云、配网、语音对话、设备控制、OTA。一些厂商和开源社区把这一段做成现成的开发板和 Agent 平台：在平台上创建产品和智能体，把配置写进固件，配网后设备连云。硬件负责感知和执行，平台负责智能体和后续运营。本页把这类「土壤」放在一起看，先用灵机一动 Agent 平台 2.0 与 LJWB130 开发板作一个工作示例，后续还可以收录更多开发板产品。
>
> 本页是跨品类横切导读，客观中立，不背书。开发板和平台的参数均为厂商或招募稿口径。

## 1. 这类土壤提供什么

| 环节 | 过去每个团队自己做 | 平台 / 开发板接手的部分 |
|---|---|---|
| 上云与配网 | 自建设备接入、配网流程 | 平台配套的配网与连云流程（灵机一动招募稿：小程序蓝牙配网、MQTT 物模型连云） |
| 语音对话 | 串接 ASR、LLM、TTS，做唤醒和打断 | 平台侧配置角色、知识库、插件，改风格不必重新烧录 |
| 设备控制 | 自定义协议，把语义映射到灯光、音量等 | 物模型定义设备能力，与智能体能力衔接 |
| 运营与升级 | 自建 OTA 和版本通道 | 后台改配置不必重新烧录；OTA 升级 |

「硬件负责感知执行，平台负责智能运营」是灵机一动招募稿的原话（见第 3 节来源）。

平台降低的是通用层的重复开发。产品层的问题不变：这台设备替用户办成什么事，用什么形态，怎样建立信任。

## 2. 本仓已有的同类条目

| 土壤 | 形态 | 本仓位置 |
|---|---|---|
| 小智（XiaoZhi） | 开源 ESP32 固件 + 托管云或自建服务端 | [02 小智开源方案](./02-xiaozhi.md) |
| 百炼硬件 Agent 开发平台（Agent Studio for Hardware） | 端侧 SDK + 云端全链路 + 可视化配置 | [01 千问方案 §1.1](./01-qwen/README.md) |
| 乐鑫 ESP-VoCat（喵伴）+ 火山引擎硬件对话智能体 | ESP32-S3 语音开发套件 + 云端智能体 | 本页第 4 节 |
| Seeed Studio reComputer RK Series（RK3576 / RK3588） | 开源 Rockchip AI Box（带壳主动散热，122 × 92 × 54 mm）；预装 Armbian；端侧 NPU 推理开发盒 | 本页第 6 节 |

## 3. 工作示例：灵机一动 Agent 平台 2.0 + LJWB130 开发板

### 3.1 平台

- **主体**：灵机一动由小匠物联孵化，成立于 2025 年，定位为「面向全球消费电子行业的 Agent 创建与管理平台」（[官网 · 关于我们](https://www.ljyd.cn/about)，查证 2026-12-04）。
- **三层能力**（[官网首页](https://www.ljyd.cn/)，查证 2026-12-04）：
  - 物模型体系：面向智能硬件建立标准化物模型，「实现设备能力与智能体能力的高效衔接」。
  - AI Agent 平台：构建「模型 + 记忆 + 知识 + 意图」一体化智能体系。
  - 垂类模型引擎：官网写「沉淀宠物与家居两大垂直领域的深度模型能力」。
- **2.0 公开版**：官网稿写「平台由此前的邀请制转为公开注册」，主张「Agent不是一个Demo，而是一个产品」。新增 AI 主动追问与方案完整度展示、六步向导（产品信息、设备开发、控制面板、配网引导），对话和蓝图生成采用 SSE 流式输出（[官网 news/22](https://www.ljyd.cn/news/22)，页头 2026-11-30，查证 2026-12-04）。公开注册的具体日期：同题微博长文页头为 2026-10-16，待核实。

### 3.2 开发者平台

- **入口**：[platform.ljyd.cn](https://platform.ljyd.cn/) 可访问（浏览器打开，查证 2026-12-04）。打开后进入登录页 `https://platform.ljyd.cn/#/login`。公开可见的是登录页，以及《用户协议》《隐私政策》；工作台、产品创建、文档中心等需要登录后才能看。未登录访问 `#/docs` 显示 404。本页只写公开可见的内容。
- 登录页自称「AI Agent 应用创建平台」。左侧文案：「快速创建属于你的硬件智能体」「从品类选择到产品定义，再到在线体验，一条清晰路径把想法变成可交互的智能硬件产品」。
- 登录页左侧配图是产品创建界面的示意，不是已登录后的真实工作台。图上可见的能力标签为：垂类模型、长期记忆、专属知识库、产品物模型；流程示意包括按三级品类确认产品边界（图上示例为智能家居 / 电工照明 / 台灯），以及「一键发布」。公开页面未见 LJWB130、收费或 SDK 下载。

### 3.3 开发板 LJWB130

以下参数来自灵机一动首批体验官招募稿（ai6s.net 转载，作者 ljyd_xj，2026-11-30）。截至 2026-12-04，ljyd.cn 官网各页未见 LJWB130 型号或规格页。

| 项 | 招募稿口径 |
|---|---|
| 主控 | 杰理 AC7911B 单芯片，运行 QUMI OS |
| 存储 | 板载 8 MB Flash、2 MB 内存 |
| 升级 | 双分区 OTA |
| 灯光 | 冷暖双路独立 PWM 调光，四种预设模式 |
| 屏幕 | 2.4 寸电容触摸屏，12 个交互页面 |
| 语音 | 板载麦克风带回采降噪；唤醒「你好，小灵」即可云端对话并随时打断 |
| 连接 | 一颗芯片同时跑 Wi-Fi 和双模蓝牙；蓝牙配网；MQTT 物模型连云 |
| 量产 | 无需安装环境，双击烧录包即可量产 |

**端云分工**：招募稿写唤醒「你好，小灵」后进入云端对话（原话「唤醒"你好，小灵"即可云端对话并随时打断」）。唤醒在板上还是云端，来源没有写明；也没有任何来源说板上运行大模型。

### 3.4 从平台到设备的流程

招募稿写的步骤：

1. 在平台创建产品与 Agent 智能体，调整语气、知识库、插件。
2. 将 PID 写入固件烧录。
3. 通过小程序蓝牙配网，设备自动连云并绑定账号。
4. 灯光、音量等功能按物模型双向同步；改问答风格或加插件在后台配置，不必重新烧录；新功能走 OTA 双备份升级。

### 3.5 应用方向

招募稿称：公版 AI 台灯目前已可量产，换壳可做氛围灯、儿童故事机；利用屏幕和扩展引脚可做香薰机、加湿器的智能面板，也可用于酒店公寓批量部署。这是厂商口径。第三方投稿提醒，开发板「适合原型验证，不直接等同于量产方案」（[环球商财网，2026-12-01](https://www.econews.cn/bdt/202612/11566.html)）。

### 3.6 体验官招募

- 招募稿（2026-11-30）写「即日起，灵机一动正式开启首批多模态开发板体验官招募」，入选者「定向免费配发LJWB130多模态开发套件」。
- 入选者开发中需使用平台两项及以上核心能力（智能体角色定义、稳定语音对话、智能场景配置、丰富插件生态等），交付「一个能够在真实硬件上运行的Demo」。
- 报名扫海报二维码填表，审核通过后寄送套件；写明「首批体验名额限时开放」，未写截止日期。截至 2026-12-04 是否仍开放：待核实。
- 未见 LJWB130 公开售价。

### 3.7 黑客松示例

官网稿（[news/24](https://www.ljyd.cn/news/24)，2026-11-02）：2026 杭甬温三城联动 AI 黑客松 48 小时，「AI+硬件」赛道获奖作品为一等奖 AI智能学习伙伴、二等奖 蘑菇练琴伙伴、三等奖 灵犀机甲桌宠。这些是赛事 Demo，不是在售产品，本仓不建产品卡。

## 4. 对照：乐鑫 ESP-VoCat（喵伴）+ 火山引擎硬件对话智能体

- 乐鑫文档：「ESP-VoCat 喵伴是乐鑫携手火山引擎扣子大模型团队打造的智能 AI 开发套件，适用于玩具、智能音箱、智能中控等需要大模型赋能的语音交互类产品。」硬件为 ESP32-S3 模组、1.85 寸 QSPI 圆形触摸屏、双麦阵列，支持离线语音唤醒与声源定位（[乐鑫 ESP-VoCat 文档](https://docs.espressif.com/projects/esp-dev-kits/zh_CN/latest/esp32s3/esp-vocat/index.html)，查证 2026-12-04）。
- 火山引擎文档写，为帮助快速集成硬件对话智能体，提供了开源的示例工程（Demo）和设备端 SDK；并列「乐鑫 ESP32-S3-EchoEar（喵伴）」及烧录体验包（[火山引擎 · 获取 Demo 和 SDK](https://docs.volcengine.com/docs/real-time-communication/hardware-agent-demo-and-sdk?lang=zh)，查证 2026-12-04）。

## 5. 选型时要问的

- 对话链路在云端还是端侧；断网时设备还能做什么。
- 平台是否绑定自家云和模组；换模型、换云的成本。
- 物模型能否覆盖产品需要的设备能力。
- 原型板到量产之间还要补哪些硬件、认证和合规工作。
- 平台收费口径：设备授权、云端用量、订阅（本页未核实灵机一动的收费）。

## 6. Seeed Studio reComputer RK Series（开发向 AI Box）

Seeed Studio reComputer RK Series（reComputer RK3576 / reComputer RK3588）是开源 Rockchip AI Box。形态是带壳、主动散热的整机盒子，规格尺寸 122 × 92 × 54 mm，不是裸板；官方用这一形态对照传统单板电脑（[reComputer RK3576 产品页](https://www.seeedstudio.com/reComputer-RK3576-Open-Rockchip-AI-Box-tailored-for-AI-Application-Development.html) · [reComputer RK3588 产品页](https://www.seeedstudio.com/reComputer-RK3588-Open-Rockchip-AI-Box-tailored-for-AI-Application-Development.html)，查证 2026-12-08）。

### 6.1 四个标准配置

目录号取各变体页 JSON-LD 的 `sku`。

| 型号 | RAM | 目录 sku | 变体页 |
|---|---|---|---|
| RK3576-20 | 4GB | 100062096 | [RK3576-20](https://www.seeedstudio.com/reComputer-RK3576-20-p-6816.html) |
| RK3576-30 | 8GB | 100052518 | [RK3576-30](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html) |
| RK3588-30 | 8GB | 100071234 | [RK3588-30](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html) |
| RK3588-40 | 16GB | 100086238 | [RK3588-40](https://www.seeedstudio.com/reComputer-RK3588-40-p-6818.html) |

更高容量（RK3576 16GB、定制 32GB RK3588）见官方规格表，下单页待核实，本页不写现货价。

### 6.2 端侧 NPU 推理

- 板载 INT8 约 6 TOPS NPU。产品页写可在设备上做推理，原文 "without relying on the cloud"（[reComputer RK3576 产品页](https://www.seeedstudio.com/reComputer-RK3576-Open-Rockchip-AI-Box-tailored-for-AI-Application-Development.html)，查证 2026-12-08）。
- 工具链为 RKNN-Toolkit2 与 RKLLM。[reComputer AI Lab](https://sensecraft.seeed.cc/ai-lab/en/tutorials/rk/edge-ai-computer/rk3588/recomputer-rk3588-overview) 的一键部署示例包括计算机视觉（YOLO、YOLO11 等）、大语言模型（DeepSeek-R1 Distill Qwen 等）、视觉语言模型（Qwen2.5-VL）、语音（Whisper、MMS-TTS）（查证 2026-12-08）。
- 官方称 M.2 可把算力扩展到约 26 TOPS。扩展卡细节不展开。

### 6.3 软件

- 产品页写 Armbian Pre-installed。
- Armbian 主站上 [recomputer-rk3576-devkit](https://www.armbian.com/recomputer-rk3576-devkit/) 与 [recomputer-rk3588-devkit](https://www.armbian.com/recomputer-rk3588-devkit/) 均为 Platinum 支持，并提供 Stable 镜像（查证 2026-12-08）。

### 6.4 现价

现价（seeedstudio.com，查证 2026-12-08）。下表取各型号变体页 JSON-LD Offer。China / Germany 仓为表中左列，美仓略高。三仓均为 InStock。

| 型号 | China / Germany（USD） | United States（USD） | 库存 |
|---|---|---|---|
| RK3576-20 | 159 | 164.99 | InStock |
| RK3576-30 | 199 | 206.99 | InStock |
| RK3588-30 | 279 | 289.99 | InStock |
| RK3588-40 | 349 | 362.99 | InStock |

同为 RK3576 族的铠盒 AIBOX-A1（消费向桌面 Agent 盒，本仓 04 条目约 ¥1,199，查证 2026-09-30）是另一款产品；本条是 Seeed 开发向 reComputer AI Box，不在商业九大品类建卡，也不与 SenseCAP Watcher、Jetson 开发套件混写。

> 来源：[灵机一动官网首页](https://www.ljyd.cn/) · [关于我们](https://www.ljyd.cn/about) · [开发者平台](https://platform.ljyd.cn/) · [2.0 公开版（官网 news/22）](https://www.ljyd.cn/news/22) · [黑客松收官（官网 news/24）](https://www.ljyd.cn/news/24) · [首批体验官招募稿（ai6s.net 转载，2026-11-30）](https://ai6s.net/6b0d409540858c2d881eecc4.html) · [乐鑫 ESP-VoCat 文档](https://docs.espressif.com/projects/esp-dev-kits/zh_CN/latest/esp32s3/esp-vocat/index.html) · [火山引擎 硬件对话智能体](https://docs.volcengine.com/docs/real-time-communication/hardware-agent-demo-and-sdk?lang=zh)（均查证 2026-12-04）
>
> reComputer RK Series：[reComputer RK3576 产品页](https://www.seeedstudio.com/reComputer-RK3576-Open-Rockchip-AI-Box-tailored-for-AI-Application-Development.html) · [reComputer RK3588 产品页](https://www.seeedstudio.com/reComputer-RK3588-Open-Rockchip-AI-Box-tailored-for-AI-Application-Development.html) · [RK3576-20](https://www.seeedstudio.com/reComputer-RK3576-20-p-6816.html) · [RK3576-30](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html) · [RK3588-30](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html) · [RK3588-40](https://www.seeedstudio.com/reComputer-RK3588-40-p-6818.html) · [reComputer AI Lab overview](https://sensecraft.seeed.cc/ai-lab/en/tutorials/rk/edge-ai-computer/rk3588/recomputer-rk3588-overview) · [Armbian recomputer-rk3576-devkit](https://www.armbian.com/recomputer-rk3576-devkit/) · [Armbian recomputer-rk3588-devkit](https://www.armbian.com/recomputer-rk3588-devkit/)（均查证 2026-12-08）

---

> 回到 [方案总览](./README.md) · 切到 [按品类](../by-category/) 视角
