# Contributing

## Skill Changes

1. Keep each Skill focused on one workflow.
2. Put the entry point at `skills/<skill-name>/SKILL.md`.
3. Keep the directory name and frontmatter `name` identical.
4. Put long notes under `references/`.

## MCP Changes

1. Add MCP entries only to the `## 🔌 MCP` table in `README.md` and `README.en.md`.
2. Add one row per MCP with the name, a plain-language description, and a link to the original repository (`owner/repo` as link text).
3. Keep Chinese and English entries in sync, and do not invent entries.

## Validation

Run `pnpm validate:skills` and `pnpm test` before requesting review.
Verify that MCP rows link to their original repositories and stay in sync.
Do not merge, tag, or publish unless explicitly asked.
