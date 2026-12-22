# Agent Kit

个人收藏的 Agent Skills 和 MCP servers 目录。收藏只在 README 里加一行链接，指向别人的仓库，不把对方的 `SKILL.md` 复制进本仓库。

## 收藏分类

中文 README 和英文 README 用二级标题分类。每个标题下面一张表，列是技能名称、用途、原仓库链接。链接文字用 `owner/repo`，不要写「原仓库」。用途写成通俗的话，说明什么时候用、它做什么、它不做什么，并保留触发词。不要照抄原文里的长术语。

新增技能时归入已有标题。没有合适标题才新开一个，不要一项一个标题。同一标题下按技能名称排序。中英文标题和表格保持对应。

MCP 统一收藏在 README 的 `## 🔌 MCP` 分区，表格列是名称、用途、链接。每个 MCP 加一行，链接文字用 `owner/repo`，中英文保持对应；没有条目时保留空表和「暂无收藏。」/ "No entries yet."，不要编造条目。

## 编写

只有用户明确要求在本仓库撰写原创 Skill 时，才在 `skills/<name>/SKILL.md` 写正文。收藏别人的技能时不要走这一节。

1. frontmatter 写清 `name`、`description`、`license`、`compatibility`。
2. 写明何时使用、何时不要使用。
3. 写明步骤、安全边界和结果格式。
4. 不要把 frontmatter 当成权限。命令是否执行，由宿主的批准和沙箱决定。

## 完成前

```bash
pnpm validate:skills
pnpm test
```
