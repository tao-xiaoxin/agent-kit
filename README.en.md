# Self Skills

[简体中文](README.md)

A personal collection of Agent Skills. This repository collects, organizes,
and keeps the Skills I use across hosts such as Codex and Claude Code.

The repository follows the `skills/<skill-name>/SKILL.md` layout. The generic
Git workflow Skills have been removed; no Skills are currently collected, and
personal Skills will be added as needed.

## Skills

No Skills are currently collected.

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

# Create a guided Conventional Commit
pnpm commit

# Validate the latest commit message
pnpm lint:commit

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

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the commit convention, validation
commands, and Skill authoring rules. [AGENTS.md](AGENTS.md) is the repository
instruction file for coding agents.

## License

[Apache License 2.0](LICENSE)
