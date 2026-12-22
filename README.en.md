# Self Skills

[简体中文](README.md)

A personal collection of Agent Skills. This repository collects, organizes,
and keeps the Skills I use across hosts such as Codex and Claude Code.

The repository follows the `skills/<skill-name>/SKILL.md` layout.

## Engineering

| Skill | What it does | Link |
|---|---|---|
| git-hooks-automation | Use this when you want Git to stop quality problems before you commit or push: style, formatting, type checks, a bad commit message, or a secret or huge file. It sets up shared hooks with Husky and lint-staged, the pre-commit framework, or core.hooksPath, and gives you a config you can run. It does not design the CI pipeline, and it does not replace real tests or code review. Triggers: git hooks, pre-commit, husky, lint-staged, commitlint, commit-msg, pre-push. | [findscripter/everything-skills](https://github.com/findscripter/everything-skills/blob/main/02-engineering/git-hooks-automation/SKILL.md) |

## Design

| Skill | What it does | Link |
|---|---|---|
| oil-ui | Use this when you want to design, improve, or review the look of a website, app, dashboard, or component. It sets a recognizable visual direction, can show three styles side by side, checks DESIGN.md for conflicts, and polishes hierarchy from real browser screenshots. It only makes design decisions. It does not change business logic or APIs, and it does not do small edits that are already specified, such as copy, counts, deleting one element, or reusing an existing style. If oil-ui-pro is installed, use that instead. Triggers: interface design, UI, UX, design review, DESIGN.md. | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui/blob/main/SKILL.md) |

To add a Skill:

1. Create `skills/<skill-name>/SKILL.md` and keep the directory name identical
   to the frontmatter `name`.
2. Put detailed procedures, templates, or recovery notes under the Skill's
   `references/` directory.
3. Run `pnpm validate:skills` and `pnpm test`.

See [AGENTS.md](AGENTS.md) and [CONTRIBUTING.md](CONTRIBUTING.md) for authoring
rules.

## Install

Use a GitHub CLI build that includes `gh skill`:

```bash
# Preview one Skill
gh skill preview tao-xiaoxin/self-skills <skill-name>

# Install one Skill for Codex in the current project
gh skill install tao-xiaoxin/self-skills <skill-name> \
  --agent codex --scope project

# Install one Skill for Claude Code in the current project
gh skill install tao-xiaoxin/self-skills <skill-name> \
  --agent claude-code --scope project

# Install every Skill for a user-wide Codex setup
gh skill install tao-xiaoxin/self-skills --all \
  --agent codex --scope user
```

Use the generic `skills` CLI:

```bash
# Install one Skill from this repository for Codex globally
npx skills add tao-xiaoxin/self-skills \
  --skill <skill-name> --global --agent codex --yes

# Update one installed Skill, or all globally installed Skills
npx skills update <skill-name> --global
npx skills update --global
```

`npx skills update <skill> --global` updates a Skill only after it was installed
and its source was recorded by that CLI. `update --global` updates all global
Skills.

Read [host compatibility](docs/host-compatibility.md) for host differences and
local installation.

## Develop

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
skills/<skill-name>/SKILL.md      Portable, installable Skill entry point
skills/<skill-name>/references/   Detailed procedures and templates
.husky/                           Local Git hooks
docs/                             Host compatibility and Git init prompt
scripts/                          Repository validation helpers
.github/workflows/                CI validation workflow
```

## Contributing

Read [AGENTS.md](AGENTS.md) and [CONTRIBUTING.md](CONTRIBUTING.md) for Skill
authoring rules.

## License

[Apache License 2.0](LICENSE)
