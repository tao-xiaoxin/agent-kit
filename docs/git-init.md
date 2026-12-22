# 新仓库 Git

新建仓库需要使用 Git 时，把下面这段当作提示词。

```text
新仓库需要 Git 时只做这些：
- 在仓库根目录执行 git init -b main。已经是 Git 仓库就不要重新初始化。
- 不要安装 Husky 或 commitlint，不要修改 core.hooksPath。提交标题由本机钩子检查。
- 标题写成 type(scope): 摘要。scope 必填，不以句号结尾，整行不超过 72 个字符。
- 只暂存这次指定的文件。没有明确要求就不要提交，也不要推送。
```
