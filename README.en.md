<div align="center">

# Agent Kit

[简体中文](README.md) · **English**

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)
[![Validate Skills](https://github.com/tao-xiaoxin/agent-kit/actions/workflows/validate.yml/badge.svg)](https://github.com/tao-xiaoxin/agent-kit/actions/workflows/validate.yml)
[![Collection: Skills · MCP](https://img.shields.io/badge/Collection-Skills%20%C2%B7%20MCP-2563eb)](#contents)
[![Last commit](https://img.shields.io/github/last-commit/tao-xiaoxin/agent-kit?label=Last%20commit)](https://github.com/tao-xiaoxin/agent-kit/commits/main)

</div>

A personal collection of Agent Skills and MCP servers, easy to review, pick up,
and update across hosts such as Codex and Claude Code.

## Contents

- [Engineering](#️-engineering)
- [Design](#-design)
- [Content](#-content)
- [Tools](#-tools)
- [MCP](#-mcp)
- [Adding a Collection Entry](#adding-a-collection-entry)
- [Getting and Using](#getting-and-using)
- [Development](#development)
- [Repository Layout](#repository-layout)
- [Contributing](#contributing)
- [License](#license)

## 🛠️ Engineering

| Skill | What it does | Link |
|---|---|---|
| create-formal-verification-skill | Use this when a growing vibe-coded or AI-written project has order states and transition rules scattered across if/else, and you want a code audit early on, after each core feature, to lock down key rules so later AI edits do not break other logic. It finds the costliest, least-tested code, uses a fitting formal tool (model checking, proof assistants, SMT, etc.) to check one core property, and leaves a local verify skill for later rechecks. It states limits and assumptions, does not replace tests, prove the whole project, or draw diagrams; pair it with statechart for diagrams. Triggers: /create-formal-verification-skill, formal verification, state machine audit, model checking, prove an invariant. | [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack/skills/create-formal-verification-skill) |
| git-hooks-automation | Use this when you want Git to stop quality problems before you commit or push: style, formatting, type checks, a bad commit message, or a secret or huge file. It sets up shared hooks with Husky and lint-staged, the pre-commit framework, or core.hooksPath, and gives you a config you can run. It does not design the CI pipeline, and it does not replace real tests or code review. Triggers: git hooks, pre-commit, husky, lint-staged, commitlint, commit-msg, pre-push. | [findscripter/everything-skills](https://github.com/findscripter/everything-skills/blob/main/02-engineering/git-hooks-automation/SKILL.md) |
| old-coder | Use this when an AI writes code and you do not want to read it line by line, or when the change touches money, logins, data loss, concurrency, or a public API and you want a more reliable result (the "old coder" approach, inspired by Uncle Bob). It has the agent write an executable test plan (SPEC) saying what the code must and must not do, for you to approve; then it writes a failing test, writes code until it passes, and cleans up; afterwards the code runs a gauntlet of checks such as tests, types and lint, changed-line coverage, mutation testing, property tests, real execution, and dependency and secret checks, and ends with an evidence report for you to review. You read the test plan and the evidence report, not the code. It cannot prove the test plan itself is complete, and it does not replace your approval of the plan. For routine changes where you only want normal tests, write those tests directly instead. Triggers: /old-coder, old coder, reliable, TDD, prove it works, I will not read the code. | [AmazingAng/old-coder](https://github.com/AmazingAng/old-coder/blob/main/skills/old-coder/SKILL.md) |
| statechart | Use this when a growing vibe-coded or AI-written project needs a code audit early on, after each core feature, to visualize key business states and transition rules as state diagrams, or when you want to check a TLA+ model or Lean 4 proof as a diagram. It checks TLA+ models with TLC and reports the shortest bug path, or checks Lean 4 proofs, then draws a Mermaid state chart, lemma graph, or proof tree; pair it with create-formal-verification-skill to draw its verification results. It only checks and draws, does not write proofs, and does not fix what it finds. Triggers: /statechart, state diagram, state machine visualization, TLA+, Lean 4. | [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack/skills/statechart) |
| wechatide-skill | Use this when a WeChat mini program or mini game needs WeChat DevTools. It can create or import a project, compile, preview, upload, sign in, drive the simulator, read console and network logs, and manage cloud development. It does not write the mini program's business logic. Triggers: WeChat DevTools, mini program simulator, preview upload, wechatide. | [ipfans/miniprogram-skills](https://github.com/ipfans/miniprogram-skills/tree/main/plugins/wechatide-skill) |

## 🎨 Design

| Skill | What it does | Link |
|---|---|---|
| oil-ui | Use this when you want to design, improve, or review the look of a website, app, dashboard, or component. It sets a recognizable visual direction, can show three styles side by side, checks DESIGN.md for conflicts, and polishes hierarchy from real browser screenshots. It only makes design decisions. It does not change business logic or APIs, and it does not do small edits that are already specified, such as copy, counts, deleting one element, or reusing an existing style. If oil-ui-pro is installed, use that instead. Triggers: interface design, UI, UX, design review, DESIGN.md. | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui/blob/main/SKILL.md) |

## 📰 Content

| Skill | What it does | Link |
|---|---|---|
| agent-reach | Use this when you need to search or read public posts and the built-in search cannot get the body. It only reads Xiaohongshu, Bilibili, X, Reddit, YouTube captions, GitHub, V2EX, Xueqiu quotes, and LinkedIn or Boss job posts. It does not post, comment, like, message, log in for you, or ask for a password. Triggers: Xiaohongshu, Bilibili, Twitter, Reddit, YouTube, read this link, agent-reach. | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach/blob/main/agent_reach/skill/SKILL.md) |

## 🧰 Tools

| Skill | What it does | Link |
|---|---|---|
| cua-driver | Use this when you need to operate a real application window. It reads the interface, clicks by element, menu, or coordinate, then looks again to check the result. It does not open web pages, and it does not click before it can see the interface. Triggers: operate an app, GUI, automated click, cua-driver. | [trycua/cua](https://github.com/trycua/cua/blob/main/libs/cua-driver/rust/Skills/cua-driver/SKILL.md) |

## 🔌 MCP

No entries yet.

| Name | What it does | Link |
|---|---|---|

## Adding a Collection Entry

1. Collecting someone else's skill: add a row to the matching category table
   with the skill name, a plain-language description, and a link to the original
   repository (use `owner/repo` as the link text).
2. Collecting an MCP server: add a row to the MCP table with the name, a
   plain-language description, and a link to the original repository (use
   `owner/repo` as the link text).
3. Put new entries under an existing category; only add a new level-2 heading
   when no category fits. Sort skills by name within a category. Keep Chinese
   and English in sync.
4. Only when explicitly asked to write an original Skill in this repository,
   write it at `skills/<skill-name>/SKILL.md`, keep the directory name identical
   to the frontmatter `name`, and put detailed procedures under `references/`.
5. Run `pnpm validate:skills` and `pnpm test`.

## Getting and Using

Open the original repository from the "Link" column above and follow its
instructions. The example below uses `oil-oil/oil-ui`:

<details>
<summary><b>With GitHub CLI (a build that includes <code>gh skill</code>)</b></summary>

```bash
# Preview one Skill
gh skill preview oil-oil/oil-ui

# Install one Skill for Codex in the current project
gh skill install oil-oil/oil-ui \
  --agent codex --scope project

# Install one Skill for Claude Code in the current project
gh skill install oil-oil/oil-ui \
  --agent claude-code --scope project
```

</details>

<details>
<summary><b>With the generic <code>skills</code> CLI</b></summary>

```bash
# Install a Skill from its original repository for Codex globally
npx skills add oil-oil/oil-ui --global --agent codex --yes

# Update one installed Skill, or all globally installed Skills
npx skills update oil-ui --global
npx skills update --global
```

`npx skills update <skill> --global` updates a Skill only after it was installed
and its source was recorded by that CLI. `update --global` updates all global
Skills.

</details>

If an original Skill is later written in this repository
(`tao-xiaoxin/agent-kit`), replace the repository in the commands above with
`tao-xiaoxin/agent-kit` and select it with `--skill <skill-name>`. For MCP
servers, configure them according to the original repository's instructions.

Read [host compatibility](docs/host-compatibility.md) for host differences and
local installation.

## Development

Requirements: Node.js 22+ and pnpm 11+.

```bash
pnpm install

# Validate Skill structure and repository tests
pnpm validate:skills
pnpm test

# Check whitespace and conflict markers
git diff --check
```

The `prepare` script configures local Git hooks: `pre-commit` checks staged
whitespace, likely sensitive files, and Skill structure; `commit-msg` validates
the commit message; `pre-push` runs the repository tests. Existing clones can
refresh them with `pnpm prepare` after installing dependencies.

## Repository Layout

```text
README.md                         Chinese collection index (skills and MCP by category, with links to original repositories)
README.en.md                      English collection index (Skills and MCP)
skills/README.md                  Collection rules
docs/                             Host compatibility and Git init prompt
scripts/                          Repository validation helpers
.husky/                           Local Git hooks
.github/workflows/                CI validation workflow
```

## Contributing

Read [AGENTS.md](AGENTS.md) and [CONTRIBUTING.md](CONTRIBUTING.md) for Skill
and MCP collection and authoring rules.

## License

This repository is licensed under the
[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) (SPDX: `LicenseRef-MITNC-1.0`).

- Everyone except the excluded parties below may freely use, copy, modify,
  distribute, sublicense, and sell this repository's contents under MIT-style
  terms, as long as the copyright and permission notices are kept.
- No rights are granted to **Anthropic, PBC**, its affiliates, personnel
  acting on its behalf, or the crawlers, training/evaluation pipelines, models,
  products, and services it owns or operates (including Claude, Claude Code,
  and ClaudeBot). Text and data mining rights are expressly reserved.
- Because it restricts specific parties, this is a **source-available**
  license, not an OSI-approved open source license.

See [the-shop/mitnc](https://github.com/the-shop/mitnc) for the license text
and usage notes.
