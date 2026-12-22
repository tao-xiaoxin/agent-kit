# Self Skills

个人收藏的 Agent Skills。每个 Skill 只做一件事，放在 `skills/<name>/SKILL.md`。

## 目录

- 目录名与 frontmatter `name` 必须相同。
- 长说明放在该 Skill 的 `references/`。
- 跨宿主的用法写在 `SKILL.md`。只对某一个宿主成立的说明放在 `docs/`。
- 技能文件仍放在 `skills/<name>/`，不按分类再建子目录。

## 收藏分类

中文 README 和英文 README 用二级标题分类。每个标题下面一张表，列是技能名称、一句话用途、链接。用途要写出核心卖点。

新增技能时归入已有标题。没有合适标题才新开一个，不要一项一个标题。同一标题下按技能名称排序。中英文标题和表格保持对应。

## 编写

1. frontmatter 写清 `name`、`description`、`license`、`compatibility`。
2. 写明何时使用、何时不要使用。
3. 写明步骤、安全边界和结果格式。
4. 不要把 frontmatter 当成权限。命令是否执行，由宿主的批准和沙箱决定。

## 完成前

```bash
pnpm validate:skills
pnpm test
```
