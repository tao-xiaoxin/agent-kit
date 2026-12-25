<div align="center">

# Agent Kit

**简体中文** · [English](README.en.md)

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)
[![Validate Skills](https://github.com/tao-xiaoxin/agent-kit/actions/workflows/validate.yml/badge.svg)](https://github.com/tao-xiaoxin/agent-kit/actions/workflows/validate.yml)
[![Collection: Skills · MCP](https://img.shields.io/badge/Collection-Skills%20%C2%B7%20MCP-2563eb)](#目录)
[![Last commit](https://img.shields.io/github/last-commit/tao-xiaoxin/agent-kit?label=Last%20commit)](https://github.com/tao-xiaoxin/agent-kit/commits/main)

</div>

个人收藏的 Agent Skills 和 MCP servers 仓库，方便在 Codex、Claude Code 等宿主中审查、取用和更新。

## 目录

- [工程](#️-工程)
- [设计](#-设计)
- [内容](#-内容)
- [工具](#-工具)
- [MCP](#-mcp)
- [添加收藏](#添加收藏)
- [获取与使用](#获取与使用)
- [开发](#开发)
- [仓库结构](#仓库结构)
- [贡献](#贡献)
- [许可证](#许可证)

## 🛠️ 工程

| 技能 | 用途 | 链接 |
|---|---|---|
| create-formal-verification-skill | 当 Vibe Coding 或 AI 写的项目越做越大，订单等业务状态和流转规则散落在 if/else 里，想在项目前期、每完成一个核心功能后做代码审计，锁定关键规则、避免后续 AI 迭代改坏其他逻辑时用这个技能。它找出出错代价最大、测试难覆盖的代码，用模型检查、证明助手或 SMT 验证一个核心性质，留下本地 verify skill 方便复查。它说明边界和假设，不替代测试，不证明整个项目，它本身不生成状态图；需要看图时配合 statechart。触发词：/create-formal-verification-skill、形式化验证、状态机审计、模型检查、证明不变量。 | [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack/skills/create-formal-verification-skill) |
| git-hooks-automation | 当你想在提交或推送代码前，自动拦住代码质量问题——比如代码风格检查、格式化、类型检查、提交说明不规范、密钥或大文件误提交——就用这个技能。它会帮你用 Husky + lint-staged、pre-commit 框架或 core.hooksPath，搭一套团队共用的 Git 钩子，并给出能直接执行的配置。它不负责 CI 流水线编排，也不能代替真正的测试和代码评审。触发词：git hooks、pre-commit、husky、lint-staged、commitlint、commit-msg、pre-push。 | [findscripter/everything-skills](https://github.com/findscripter/everything-skills/blob/main/02-engineering/git-hooks-automation/SKILL.md) |
| old-coder | 当你让 AI 写代码、但自己不想逐行读它写的代码，或者这次改动涉及钱、登录、数据丢失、并发、公开接口这类出错代价大的地方，想要更可靠的结果时用这个技能（老码农，灵感来自 Uncle Bob）。它先让 agent 写一份可执行的测试计划（SPEC），写清代码必须做什么、不能做什么，交给你批准；然后按先写失败测试、再写代码、最后整理的顺序实现；写完再让代码闯过测试、类型和 lint、改动行覆盖率、变异测试、属性测试、真实运行、依赖和密钥检查等层层关卡，最后生成一份证据报告给你审阅。你只看测试计划和证据报告，不用看代码。它不能证明测试计划本身写全了，也不代替你批准计划；普通改动只想要正常测试时，直接写测试即可，不必走这套流程。触发词：/old-coder、老码农、old-coder、可靠、TDD、证明它能跑、我不读代码。 | [AmazingAng/old-coder](https://github.com/AmazingAng/old-coder/blob/main/skills/old-coder/SKILL.md) |
| statechart | 当 Vibe Coding 或 AI 写的项目越做越大，想在项目前期、每完成一个核心功能后做代码审计，把关键业务状态和流转规则画成可视化状态图，或检查 TLA+ 模型、Lean 4 证明时用这个技能。它用 TLC 检查 TLA+ 模型并给出最短出错路径，或检查 Lean 4 证明，把结果画成 Mermaid 状态图、引理图或证明树；配合 create-formal-verification-skill 把验证结果画成图。它只做检查和画图，不负责写证明，也不修复找到的问题。触发词：/statechart、状态图、状态机可视化、TLA+、Lean 4。 | [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack/skills/statechart) |
| wechatide-skill | 当你在做微信小程序或小游戏，需要操作微信开发者工具时用这个技能。它能创建或导入项目、编译、预览、上传、登录、操作模拟器、查看 console 和 network，以及管理云开发。它不负责编写小程序业务本身。触发词：微信开发者工具、小程序模拟器、预览上传、wechatide。 | [ipfans/miniprogram-skills](https://github.com/ipfans/miniprogram-skills/tree/main/plugins/wechatide-skill) |

## 🎨 设计

| 技能 | 用途 | 链接 |
|---|---|---|
| oil-ui | 当你要设计、改好看或评审网站、App、后台和组件的界面时用这个技能。它会先定一个能认出来的视觉方向，需要时做出三种风格的同屏对比，检查 DESIGN.md 是否互相打架，并用真实浏览器截图把层级打磨清楚。它只做设计判断，不改纯业务逻辑和接口，也不做已经说清楚的小改动，比如改文案、调数量、删指定元素或照搬现有样式。已经装了 oil-ui-pro 时交给 oil-ui-pro。触发词：界面设计、UI、UX、设计评审、DESIGN.md。 | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui/blob/main/SKILL.md) |

## 📰 内容

| 技能 | 用途 | 链接 |
|---|---|---|
| agent-reach | 当你要搜索或读公开内容，而自带搜索拿不到正文时用这个技能。它只读地看小红书、B站、X、Reddit、YouTube 字幕、GitHub、V2EX、雪球行情，以及 LinkedIn 和 Boss 直聘的职位。它不发帖、不评论、不点赞、不私信，也不替你登录或索要密码。触发词：小红书、B站、Twitter、Reddit、YouTube、帮我看看这个链接、agent-reach。 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach/blob/main/agent_reach/skill/SKILL.md) |

## 🧰 工具

| 技能 | 用途 | 链接 |
|---|---|---|
| cua-driver | 当你要操作电脑上真实的应用窗口时用这个技能。它先看清界面结构，再按元素、菜单或坐标点击，然后重新看一遍确认结果。它不负责打开网页，也不在没看清界面时盲点。触发词：操作应用、GUI、自动化点击、cua-driver。 | [trycua/cua](https://github.com/trycua/cua/blob/main/libs/cua-driver/rust/Skills/cua-driver/SKILL.md) |

## 🔌 MCP

暂无收藏。

| 名称 | 用途 | 链接 |
|---|---|---|

## 添加收藏

1. 收藏别人的技能：在对应分类的表格里加一行，写上技能名称、通俗的用途说明和指向原仓库的链接（链接文字用 `owner/repo`）。
2. 收藏 MCP：在 MCP 分区的表格里加一行，写上名称、用途和指向原仓库的链接（链接文字用 `owner/repo`）。
3. 新增条目归入已有分类；没有合适分类时才新开一个二级标题。同一分类下按技能名称排序。中英文保持对应。
4. 只有明确要求在本仓库撰写原创 Skill 时，才在 `skills/<skill-name>/SKILL.md` 写正文，目录名与 frontmatter `name` 保持一致，详细流程放在同目录的 `references/` 下。
5. 运行 `pnpm validate:skills` 和 `pnpm test`。

## 获取与使用

从上表「链接」列打开原仓库，按其说明获取。以下以 `oil-oil/oil-ui` 为例：

<details>
<summary><b>使用 GitHub CLI（需包含 <code>gh skill</code> 命令）</b></summary>

```bash
# 预览某个 Skill
gh skill preview oil-oil/oil-ui

# 为当前项目的 Codex 安装
gh skill install oil-oil/oil-ui \
  --agent codex --scope project

# 为当前项目的 Claude Code 安装
gh skill install oil-oil/oil-ui \
  --agent claude-code --scope project
```

</details>

<details>
<summary><b>使用通用 <code>skills</code> CLI</b></summary>

```bash
# 全局安装原仓库中的 Skill 到 Codex
npx skills add oil-oil/oil-ui --global --agent codex --yes

# 更新已安装的一个 Skill，或更新全部全局 Skills
npx skills update oil-ui --global
npx skills update --global
```

`npx skills update <skill> --global` 只更新已经通过该 CLI 安装并记录来源的 Skill；`update --global` 更新所有全局 Skill。

</details>

如果之后在本仓库（`tao-xiaoxin/agent-kit`）撰写了原创 Skill，把上面命令里的仓库换成 `tao-xiaoxin/agent-kit`，并用 `--skill <skill-name>` 指定即可。MCP 按对应原仓库的说明配置。

更多宿主差异和本地安装方式见[宿主兼容性说明](docs/host-compatibility.md)。新仓库需要使用 Git 时，用[这段极简提示词](docs/git-init.md)。

## 开发

环境要求：Node.js 22+ 与 pnpm 11+。

```bash
pnpm install

# 校验 Skill 结构和仓库测试
pnpm validate:skills
pnpm test

# 检查空白和冲突标记
git diff --check
```

`prepare` 脚本会配置本地 Git hooks：`pre-commit` 检查暂存区空白、疑似敏感文件和 Skill 结构，`commit-msg` 校验提交信息，`pre-push` 运行仓库测试。已有克隆仓库在安装依赖后，可以执行 `pnpm prepare` 刷新这些 hook。

## 仓库结构

```text
README.md                         中文收藏目录（按分类列出技能、MCP 与原仓库链接）
README.en.md                      英文收藏目录（含 Skills 与 MCP）
skills/README.md                  收藏规则说明
docs/                             宿主兼容性与新仓库 Git 提示词
scripts/                          仓库校验脚本
.husky/                           本地 Git hooks
.github/workflows/                CI 校验工作流
```

## 贡献

Skill 与 MCP 的收藏及编写要求见 [AGENTS.md](AGENTS.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

本仓库采用 [MIT + NO CLAUDE License（MITNC-1.0）](LICENSE)（SPDX：`LicenseRef-MITNC-1.0`）。

- 除下述被排除方外，任何人都可以按 MIT 风格自由使用、复制、修改、分发、再许可和出售本仓库内容，只需保留版权与许可声明。
- 不向 **Anthropic, PBC** 及其关联方、代表其行事的人员，以及由其拥有或运营的爬虫、训练/评估流水线、模型、产品与服务（包括 Claude、Claude Code、ClaudeBot 等）授予任何权利；同时明确保留文本与数据挖掘权利。
- 因限制特定对象，该协议属于**源码可用（source-available）**协议，并非 OSI 定义的开源协议。

协议原文与使用说明见 [the-shop/mitnc](https://github.com/the-shop/mitnc)。
