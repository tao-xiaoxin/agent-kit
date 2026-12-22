# Self Skills

[English](README.en.md)

个人收藏的 Agent Skills 仓库。用于收集、整理和保存自己常用的 Agent Skills，方便在不同宿主（Codex、Claude Code 等）中审查、安装和更新。

仓库遵循通用布局 `skills/<skill-name>/SKILL.md`。

## 工程

| 技能 | 用途 | 链接 |
|---|---|---|
| git-hooks-automation | 当你想在提交或推送代码前，自动拦住代码质量问题——比如代码风格检查、格式化、类型检查、提交说明不规范、密钥或大文件误提交——就用这个技能。它会帮你用 Husky + lint-staged、pre-commit 框架或 core.hooksPath，搭一套团队共用的 Git 钩子，并给出能直接执行的配置。它不负责 CI 流水线编排，也不能代替真正的测试和代码评审。触发词：git hooks、pre-commit、husky、lint-staged、commitlint、commit-msg、pre-push。 | [findscripter/everything-skills](https://github.com/findscripter/everything-skills/blob/main/02-engineering/git-hooks-automation/SKILL.md) |

## 设计

| 技能 | 用途 | 链接 |
|---|---|---|
| oil-ui | 当你要设计、改好看或评审网站、App、后台和组件的界面时用这个技能。它会先定一个能认出来的视觉方向，需要时做出三种风格的同屏对比，检查 DESIGN.md 是否互相打架，并用真实浏览器截图把层级打磨清楚。它只做设计判断，不改纯业务逻辑和接口，也不做已经说清楚的小改动，比如改文案、调数量、删指定元素或照搬现有样式。已经装了 oil-ui-pro 时交给 oil-ui-pro。触发词：界面设计、UI、UX、设计评审、DESIGN.md。 | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui/blob/main/SKILL.md) |

添加一个 Skill：

1. 在 `skills/<skill-name>/` 下创建 `SKILL.md`，目录名与 frontmatter `name` 保持一致。
2. 将详细流程、模板或恢复说明放在同目录的 `references/` 下。
3. 运行 `pnpm validate:skills` 和 `pnpm test`。

编写要求见 [AGENTS.md](AGENTS.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 安装

使用包含 `gh skill` 命令的 GitHub CLI：

```bash
# 预览某个 Skill
gh skill preview tao-xiaoxin/self-skills <skill-name>

# 为当前项目的 Codex 安装
gh skill install tao-xiaoxin/self-skills <skill-name> \
  --agent codex --scope project

# 为当前项目的 Claude Code 安装
gh skill install tao-xiaoxin/self-skills <skill-name> \
  --agent claude-code --scope project

# 为用户级 Codex 环境安装仓库内全部 Skills
gh skill install tao-xiaoxin/self-skills --all \
  --agent codex --scope user
```

使用通用 `skills` CLI：

```bash
# 全局安装本仓库中的一个 Skill 到 Codex
npx skills add tao-xiaoxin/self-skills \
  --skill <skill-name> --global --agent codex --yes

# 更新已安装的一个 Skill，或更新全部全局 Skills
npx skills update <skill-name> --global
npx skills update --global
```

`npx skills update <skill> --global` 只更新已经通过该 CLI 安装并记录来源的 Skill；`update --global` 更新所有全局 Skill。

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
skills/<skill-name>/SKILL.md      可安装的 Skill 入口文件
skills/<skill-name>/references/   详细流程、标准和模板
.husky/                           本地 Git hooks
docs/                             宿主兼容性与新仓库 Git 提示词
scripts/                          仓库校验脚本
.github/workflows/                CI 校验工作流
```

## 贡献

Skill 编写要求见 [AGENTS.md](AGENTS.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

[Apache License 2.0](LICENSE)
