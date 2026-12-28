# Ryan Skills｜自媒体口播动效与封面原创 AI Skill 集合

> **出品**：Ryan的硅基补全计划（[@ryansayai](https://github.com/ryansayai)）  
> **个人交互官网**：👉 [**https://ryansayai.github.io**](https://ryansayai.github.io)  
> **配套文字资料与全套提示词库**：👉 [**ryansayai/ryan-ai-toolkit**](https://github.com/ryansayai/ryan-ai-toolkit)  
> **飞书云文档实时同步版**：👉 [**在线阅读 24 篇分类完整实战全集**](https://tcn3iq6zlpv5.feishu.cn/wiki/ITgNw3VaDihMnokk6OEcNblXndh)

本仓库收录 Ryan 实战打磨、可直接用于 **Google Antigravity（反重力）、Claude Code、Codex、Cursor** 等主流 AI Agent 的 **4 套原创口播视频包装与封面生成 Skill**，遵循社区通用 `skills/<name>/SKILL.md` 目录标准，开箱即用。

---

## 一、包含的 4 套原创 Skill

| Skill 名称 | 适用场景与画面规格 | 核心亮点 | 目录 / 离线包 |
| :--- | :--- | :--- | :--- |
| **`koubo-broll`** | 口播视频 B-roll 动效小样与整片包装（竖屏 9:16 / 横屏 16:9） | 内置 **9 种成熟动效风格**（暗色橙光 HUD、贴纸科普、线条动画、等轴 2.5D、液态玻璃、一镜到底纸面世界、界面风、阿杜风、Gilbert 风）与平台安全区规范，自带 Gilbert 风可运行代码模板，逐帧代码渲染 1080p 高清成片 | [源码](./skills/koubo-broll) · [`.skill` 包](./packages/koubo-broll.skill) |
| **`koubo-canvas`** | 横屏 `1920×1080` 无限画布风口播包装 | 全屏口播与无限画布丝滑推拉交替、章节大字页、抠像主持人、对话气泡与槽位卡片；**已内置完整工程渲染模板**（`engine.js` / `components.js` / `render.py` / `matte.py` 等） | [源码与模板](./skills/koubo-canvas) · [`.skill` 包](./packages/koubo-canvas.skill) · [独立模板 ZIP](./packages/koubo-canvas-template.zip) |
| **`koubo-pixel`** | 竖屏 `1080×1920` 像素风大富翁口播 B-roll | 像素棋盘一镜走格、地契章节卡、掷骰子推进、命运卡/道具卡/王炸、游戏 HUD 与 8-bit 踩点音效，严守短视频竖屏安全区 | [源码](./skills/koubo-pixel) · [`.skill` 包](./packages/koubo-pixel.skill) |
| **`heijin-cover`** | 口播黑金风高点击封面（抖音竖屏 `9:16` + 主页 `3:4`） | 红点引子 + 双行引号大标题 + 金色发光核心词 + 两句解释 + 金棕底图，代码直接渲染无损高清 PNG | [源码](./skills/heijin-cover) · [`.skill` 包](./packages/heijin-cover.skill) |

---

## 二、3 种零门槛安装方式

### 方式 1：一行命令按需安装（推荐，支持 Antigravity / Claude Code / Codex 等 75+ 工具）

```bash
# 安装本仓库全部 4 套 Skill
npx skills add ryansayai/ryan-skills

# 或只安装单个 Skill（例如只装口播 B-roll 或画布风）
npx skills add ryansayai/ryan-skills --skill koubo-broll
npx skills add ryansayai/ryan-skills --skill koubo-canvas
npx skills add ryansayai/ryan-skills --skill koubo-pixel
npx skills add ryansayai/ryan-skills --skill heijin-cover
```

### 方式 2：零代码小白装法（直接发一句话给反重力 / Claude Code / Codex）

在你的视频项目文件夹里打开对话，复制发送：

```text
请从 GitHub 仓库 https://github.com/ryansayai/ryan-skills 读取 koubo-broll（或 koubo-canvas / koubo-pixel / heijin-cover），帮我把它仅安装到当前项目的 .agents/skills 目录里，不要装到全局目录。装好后告诉我怎么触发使用。
```

> 💡 **最佳实践（防上下文冗余与技能打架）**：做视频的项目里只装视频类 Skill，写代码或做财报的文件夹别混装，按项目隔离安装，Agent 智商永远满血！

### 方式 3：离线 `.skill` 包上传（适配 Claude 桌面端 / 网页端）

直接下载 [`packages/`](./packages) 中对应的 `.skill` 文件，进入客户端 `设置 → Skills` 上传即可生效。

---

## 三、快速实战示例（以 `koubo-canvas` 为例）

1. 新建一个空任务文件夹，放进你的口播视频原片（`.mp4`）、字幕（`.srt`）和辅助录屏；
2. 用 **Antigravity 左侧 Projects** 打开该文件夹（避开聊天框 20MB 附件限制）；
3. 安装本仓库的 `koubo-canvas` 到当前项目；
4. 先发一句让 AI 出 55 秒小样探路，再定点微调后多进程并发渲全片：
   ```text
   用当前项目装好的 koubo-canvas 技能，帮我把 @口播视频 和 @字幕文件 做成横屏画布风动效包装，先出前 55 秒带音效的高清小样给我验收，不要直接渲染全片。
   ```

---

## 四、仓库结构

```text
ryan-skills/
├── README.md
├── LICENSE
├── skills/
│   ├── koubo-broll/         # 9 种口播动效 B-roll 风格 + Gilbert 风模板
│   ├── koubo-canvas/        # 横屏无限画布风 + 内置完整渲染工程模板
│   ├── koubo-pixel/         # 竖屏像素大富翁 B-roll
│   └── heijin-cover/        # 9:16 & 3:4 黑金风口播封面
└── packages/                # 预打包 .skill 与模板 .zip 离线包
```

---

## 五、开源协议

本仓库全部原创 Skill 与模板采用 [MIT License](./LICENSE) 开源。你可以自由用于个人或商业视频制作、二次修改品牌色与署名样式；如做公开二次分发请保留原作者署名。

### 全平台交流与私域服务
- **资料与 Skill 全部免费**，直接把本仓库丢给你的 AI / Agent 自动下载安装即可，自己看也行。
- **AI 自媒体交流群**：交流 AI 自媒体、搞钱；不想做免费群，**前 100 人 49 元**（交个朋友，不保证交付物，只为给大家建一个好的交流环境物，只为给大家建一个好的交流环境），**之后 99 元**，会在群里定时给大家答疑交流。口播、不露脸 IP、动效、选题、稿子，卡住了在群里问，我来回答。加微信 **`ryansayai`** 备注 **「进群」**。
- **一对一咨询 / 自媒体带做**：群友 **299 元/小时**，非群友 **499 元/小时**（看视频、改稿子、做动效、搭不露脸 IP，先把问题发我，帮不上不收钱）。加微信 **`ryansayai`** 备注 **「咨询」**。
- **抖音 / 微信公众号 / 视频号 / 小红书**：全平台同名 **`Ryan的硅基补全计划`**

*Turn information into judgment — 学会把信息变成判断，这里是 Ryan，陪你一起补全。*
