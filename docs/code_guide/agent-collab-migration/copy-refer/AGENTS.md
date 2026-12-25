# AGENTS.md — 可迁移骨架（精简版）

<!--
  用法：复制本文件到你自己的仓库根，按每节中文批注填写。
  - 规则行 = 一行加粗结论 + 指向"家"的链接（standing orders 写法）。超过 3 行就搬到链接的文档，这里只留一行。
  - 凡是 [FILL: ...] 都是待你按项目填的占位；🟢 = 机制可直接照搬，🟡 = 思想通用需按你的栈重写，🔴 = 项目独有不要抄。
  - 这是"Agent 指令类文件"，正式使用时删掉所有中文批注，保持纯英文正文（机器逐字消费，翻译制造漂移）。
-->

[PROJECT NAME] is [ONE-LINE PURPOSE]. Read [docs/architecture.md](docs/architecture.md) before changing [CORE DIR]; follow [docs/AGENTS.md](docs/AGENTS.md) for documentation.
<!-- 🟢 开头一句话 + 两个"改 X 前必读 Y"指针。这是机制③的入口，必须常驻。 -->

## Pre-stable APIs and released data
<!-- 🟡 若你没有"版本化格式/向后兼容"问题，整节删掉。若有，保留下面句式。 -->
[FILL: e.g. Public APIs are pre-stable; update every consumer.] Follow [version/status](docs/[FILL].md) and [type acknowledgements](docs/[FILL].md). Record each externally perceptible breaking change immediately in an [upgrade guide](.agents/skills/[FILL]/SKILL.md).

## Repository layout
<!-- 🟡 换成你自己的顶层目录树。作用：让 Agent 一眼知道东西放哪。-->
```
[FILL: top-level dirs, one line each with a 3-6 word purpose]
```

Commands
<!-- 🟡 换成你的真实命令；保留"命令即强制"的写法，注释写清何时用。-->
```sh
[FILL: install / test / build / check / lint ...]
```

### Run relevant checks locally
<!-- 🟢 整段可直接照搬，只替换命令名。这是"证据匹配改动面"的核心纪律。-->
Before claiming completion, run [FILL: build/check command] after [FILL: latest build]. Report only commands actually run. Match evidence to the surface: focused behavior tests for code, snapshot/screenshot for user-visible output, docs gates for docs. Never default to the full suite or repeat a passing check for commit or push; [FILL: CI name] owns exhaustive coverage.

## Secrets
<!-- 🟢 通用红线。-->
Never commit credentials. [FILL: where keys/env are read from; what CI skips without them.]

## Conventions
<!-- 以下每条都是 🟢 域无关纪律，可逐条照搬；带 [FILL] 的按你的栈补词。删掉不适用项。-->

- **Choose PR history deliberately.** Split independent changes; fix the introducing PR before propagation. Rebase with `rerere.enabled`; rewrites use `--force-with-lease`, abort on remote movement, never raw `--force`.
- **Write and update every PR description** with [FILL: pr-description skill/template]. [FILL: label taxonomy — one kind, all material areas.]
- **Tests describe behavior, not correctness.** Change obsolete behavior together with its tests; explain why in the PR.
- **An empty `catch` names the error and why**; keep its `try` to one statement ([checker](scripts/[FILL].ts)).
- **Misconfiguration fails loud** at load when self-contained, otherwise at the earliest resolvable point; never silently skip a missing referent.
- **Comments and docs state complete contracts, not reasoning transcripts** — keep behavior, failure, timing, ownership, safe-use facts; link the rationale ([standard](.agents/skills/[FILL]/SKILL.md)).
- **Create decision records only for durable rationale;** mechanical/local edits are exempt ([scope](.agents/notes/README.md)). Every record states **alternatives considered** (what was given up) — recorded, never invented. Archived records are frozen: never edit or treat as current authority.
- **Files end with exactly one trailing newline**; `git diff --cached --check` gates it.

<!-- 🟡 在此追加你的域规则，每条仍是一行加粗结论 + 链接。例：
- **[FILL: your framework rule]** ([rule](docs/[FILL].md)).
-->

## Review rules
<!-- 🟢 机制⑤：先读规则再读 diff，违规引用规则 ID。-->
Before finishing, self-review against [FILL: core guidelines](docs/[FILL]/README.md).
Read [FILL: defensive patterns](docs/[FILL]/README.md) before changing [FILL: surface types — api / client / state / concurrency / lifecycle].
<!-- Reviewers: read the rule source before the diff; cite the rule ID when flagging a violation. -->

## Type safety and documentation
<!-- 🟡 通用工程标准，按你的语言改写。-->
Everything compiles under [FILL: strict:true]. Every module and export has concise JSDoc for its non-obvious contract. Docs accompany every code change: update affected README and contracts together. One physical line per paragraph; one home per fact; word budgets in [docs/AGENTS.md](docs/AGENTS.md).

## Editing these instructions
<!-- 🟢 机制①：单一事实来源 + 多工具指针 + 字数预算。-->
[AI TOOL ENTRY FILES] point to this file (symlink/9-byte pointer); edit the real file. Keep each rule self-contained while linking high-level docs. Condense when clarity survives; raise a `verify-doc-budgets` ceiling only when required content needs the space, and justify the manifest diff in the PR.
<!-- 配套：scripts/doc-budgets.manifest.json 登记 {target, ceiling}；verify-doc-budgets 拒绝超限/未登记。超限顺序：搬走 → 压缩 → 提额。-->
