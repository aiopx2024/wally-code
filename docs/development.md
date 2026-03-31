# 开发与维护

这份仓库当前已经具备本地启动、修改和提交的基本条件。后续维护时，优先按这份流程执行，避免每次重新摸索环境。

## 前置条件

- Bun `>= 1.3.5`
- Node.js `>= 24`
- 可用的认证环境，至少保证 `bun run check:auth` 能返回正常状态

如果刚改过 shell 配置，先执行：

```bash
source ~/.profile
```

确认 Bun 已生效：

```bash
bun --version
```

## 首次使用

安装依赖：

```bash
bun install
```

执行统一自检：

```bash
bun run check
```

自检包含两步：

- `bun run check:runtime`
  验证恢复入口能正常启动并返回版本号
- `bun run check:auth`
  验证当前环境下认证状态可读

## 日常开发

启动交互 CLI：

```bash
bun run dev
```

只验证最小启动：

```bash
bun run version
```

改完代码后的推荐顺序：

```bash
bun run check:runtime
bun run dev
```

如果你改了登录、配置、服务端连接或命令分发，再补一次完整检查：

```bash
bun run check
```

## Git 工作流

查看变更：

```bash
git status
git diff
```

提交变更：

```bash
git add -A
git commit -m "Your change summary"
```

当前仓库已经初始化为本地 Git 仓库，后续修改都应该基于提交记录推进，不要再把它当成一次性目录使用。

## 常见问题

`bun: command not found`

说明当前 shell 还没有重新加载 profile。执行：

```bash
source ~/.profile
```

然后再确认：

```bash
which bun
bun --version
```

`bun run check:auth` 很慢

这是正常现象。认证状态检查会走实际配置和远端环境，不会像纯本地版本检查那样立即返回。

`bun install` 之后仍然无法启动

先看最小入口是否还通：

```bash
bun run check:runtime
```

如果这一步失败，再去看你最近改动的入口、依赖或恢复文件是否引入了新的缺失引用。
