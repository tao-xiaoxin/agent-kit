# Host Compatibility

This repository is a personal collection of Agent Skills. Other people's
skills are listed in the category tables of [README.md](../README.md) and
[README.en.md](../README.en.md), with links to their original repositories;
their `SKILL.md` files are not copied here. Get a collected skill from its
original repository and follow that repository's instructions.

Only an original Skill explicitly written in this repository lives at
`skills/<name>/SKILL.md`. Such a Skill follows the open Agent Skills layout,
stays host-neutral, and can be copied by GitHub CLI into each host's
configured project or user scope.

## GitHub CLI

Use a GitHub CLI build that includes `gh skill`. The example below uses the
collected skill `oil-oil/oil-ui`:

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

To try an original Skill from a local clone of this repository, install from
the local path:

```bash
# Install every local original Skill into the current Codex project
gh skill install . --from-local \
  --agent codex --scope project --all

# Install every local original Skill into the current Claude Code project
gh skill install . --from-local \
  --agent claude-code --scope project --all
```

Use `gh skill list` to inspect installed Skills and `gh skill update` to fetch
newer upstream versions. Local installation is a copy-based test workflow; keep
editing the source repository rather than the installed copy.

## Generic `skills` CLI

The generic Skills CLI can install a Skill from its original repository:

```bash
# Install one Skill globally for Codex
npx skills add oil-oil/oil-ui --global --agent codex --yes

# Update one installed Skill or all global Skills
npx skills update oil-ui --global
npx skills update --global
```

The update command operates on Skills previously installed by that CLI. It
does not discover an arbitrary local directory unless it is first added as a
package/source.

For an original Skill written in this repository, use
`npx skills add tao-xiaoxin/self-skills --skill <skill-name> --global --agent codex --yes`.

Model selection remains a host-level setting. This repository does not install
a separate provider, model profile, or child-agent bridge.

## Codex

Install through `gh skill install --agent codex`. Choose Skills from this
personal collection explicitly; collecting a Skill does not imply that
it should run automatically.

Codex approval and sandbox settings remain the authority for whether the host
may execute a command.

## Claude Code

Install through `gh skill install --agent claude-code`. Collected Skills are
standard Skills, including direct user invocation of a named Skill.

Claude Code permissions remain the enforcement layer for commands. This
repository does not ship Git workflow Skills or project hooks.

## Manual Fallback

When `gh skill` is unavailable, copy the Skill directory from its original
repository (or, for an original Skill, from this repository) into the host's
project Skill directory according to that host's documentation. Keep the
entire directory, including `references/`.

Do not add host-specific installation metadata to source `SKILL.md` files. The
distribution tool owns its installed-copy metadata.
