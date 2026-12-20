# 从 deepseek-harness 带走人机协同：迁移指南

> 研究对象：[deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)（DeepSeek 的 all-plugin Agent 开发框架）。
> 目标：把其中"人与 AI 协同开发"的规范与工具，按**可迁移性**拆解给任何想在自己的项目里复刻这套体系的人。
> 配图：[diagrams/](diagrams/) 下 8 张交互 HTML（每节点带【目标/工具/迁移】三段说明），与本文同目录配套阅读。

**三色判定**：🟢 直接照搬（机制与模式，零专有内容）· 🟡 改后迁移（思想通用，实现需按你的栈重写）· 🔴 项目独有（依赖特定框架/数据模型，不迁）。

---

## Installment 0：总框架——生效机制只有 7 种

任何一个文件问"它凭什么管用"，答案必属其一：

| # | 机制 | 生效方式 | 强制者 |
|---|---|---|---|
| ① | 自动注入 | 每次会话开头被 Agent 运行时自动装载 | 运行时的装载行为 |
| ② | 触发加载 | 任务与 frontmatter 描述匹配时才装载 | 任务-描述匹配 |
| ③ | 前置阅读契约 | ①里的一行规则命令"改某类代码前必读" | ① + ⑤ 二次强制 |
| ④ | 机器强制 | 编进"改动必须通过的命令"，红即失败 | 钩子/本地命令/CI |
| ⑤ | 评审引用 | 评审者按规则页判读并引用规则 ID | 人的语义评审 |
| ⑥ | 配对同步 | 结构性耦合：动一侧另一侧 gate 变红 | ④（配对 gate） |
| ⑦ | 决策记忆 | 记录"为什么+放弃了什么"，分歧导向讨论 | ④（格式 gate）+ ⑤ |

**依赖链**：③⑤⑦ 的强制力最终追溯到 ①（嘴：规则被读到）和 ④（手：违规被拦）。

**图**：[migration-map-tree.html](diagrams/migration-map-tree.html)（分支=机制，叶=文件，颜色=判定）

---

## Installment 1：AGENTS.md 树（机制 ①）

### 文件清单（真实路径）
- `AGENTS.md`（根，约 16KB，字数预算 2000/2000 冻结）+ 15 个子树副本（`packages/`、`docs/`、`scripts/`、`benchmarks/`、`website/`、`vendor/`、`native/system/`、`.github/`、`.agents/notes/`、`packages/{client,experimental,schedule,web}/` 等）
- `CLAUDE.md`（根与 packages/ 下各一份，9 字节指针文件，内容即字符串 `AGENTS.md`）
- `scripts/doc-budgets.manifest.json`（22 份常驻文档的 `{target, ceiling}` 台账）

### 生效链路
1. **谁加载**：Agent 运行时每次会话自动读根文件 + 工作目录链上的子树文件——零操作成本生效；
2. **多工具同名**：Claude Code 找 `CLAUDE.md`，读到的 9 字节内容把它引到 `AGENTS.md`——规则只有一份（单一事实来源），改规则永远只改 AGENTS.md；
3. **standing orders 写法**：每条规则 = 一行加粗结论 + 指向"家"的链接（如 "*Waterfall listeners MUST call `next()`* ([cordis-primer.md](…))"）；故事、示例、场景流程明文禁止入内；
4. **红会怎样**：`verify-doc-budgets` 拒绝超限/未登记的常驻文档；超限处置顺序固定：搬走（Relocate）→ 压缩（Condense）→ 确需才申请提额（Raise，PR 里说明理由）。上限是护栏不是缩减目标；
5. **分工纪律**：根管全局（每会话必需），子树只写本目录特有，禁止重抄全局规则（一事实一家）。

### 迁移判定
| 项 | 判定 | 怎么做 |
|---|---|---|
| 分层结构 + standing orders 写法 | 🟢 | 仓库根建 AGENTS.md；每条 1–3 行结论+链接；子目录按需加局部文件 |
| 多工具指针 | 🟢 | 各 AI 工具的入口文件名全部做成指向同一份的指针/符号链接 |
| 字数预算台账 + 校验 gate | 🟡 | 约 100 行脚本：登记常驻文件、数字数、超限报错（报错含超额文件名与建议动作） |
| 规则内容本体 | 🟡/🔴 | 域相关内容按你的项目重写；框架绑定类（如 Cordis 规则）不迁 |

---

## Installment 2：docs/ 强制前置层（机制 ③⑤）

### 文件清单
- `docs/architecture.md`（2400/2410 冻结）——有序地图：组成、循环、接缝、扩展点
- `docs/defensive-patterns/`——按工件分页的评审强制缺陷规则：`general`、`package-surface`、`remote-and-api`、`client-components`、`conversation-and-session`
- `docs/core-guidelines/`——按领域分文件的编号写码规则：`general`、`frontend`、`backend`、`data-exchange`、`prompt`（编号如 G.9，评审可直接引用）
- `docs/subsystems/`（每子系统一页：类型+语义+生成的 Cordis API）、`docs/cookbook/`（adding-a-* 系列）、`docs/postmortem/`（编号事故复盘，全仓唯一叙事层）、`docs/upgrade-guide/`、`docs/user/`、`docs/glossary.md`、`docs/testing.md`、`docs/development.md`

### 生效链路
1. **入口在 ①**：根 AGENTS.md 写"改 `packages/` 前先读 architecture.md；改会话/并发/子进程前读 defensive-patterns"——深文档本身没人主动读，靠常驻指令**逼读**；
2. **二次强制在 ⑤**：`dsh-code-review` 把这些列为 Sources of truth，要求评审者"先读规则再读 diff"、违规时**引用规则 ID**；
3. **放置由户籍表管**：`docs/AGENTS.md` 的 tier 表给每类事实唯一home——bugs→postmortems、rationale→Agent Notes、procedures→cookbooks、types→subsystems、contracts→READMEs；放错家 = 新手最常见错误；
4. **红会怎样**：链接断（verify-md-links）、段落超一物理行（verify-md-wrap）、文档内 ts 代码块编译失败（doc-typecheck）、粘贴类型与源码漂移（verify-type-equiv）都会红。

### 迁移判定
| 项 | 判定 | 怎么做 |
|---|---|---|
| tier 分层 + 口诀 | 🟢 | 结论进 AGENTS.md，理由进决策记录，步骤进 cookbook，事实进参考页，故事进复盘，教训进评审规则 |
| "改 X 前必读 Y"前置契约 | 🟢 | 在你的 AGENTS.md 写明触发条件与必读文件 |
| 编号规则制 | 🟡 | 按你的领域重写规则内容，保留"编号可引用"格式 |
| defensive-patterns 分页法 | 🟡 | 按你的工件类型（如页面/接口/迁移脚本）重分页 |

---

## Installment 3：Skills 任务手册（机制 ②）

### 文件清单
`.agents/skills/` 下 23 个目录，各含一份 `SKILL.md`。frontmatter 两行：`name` + `description`（以 "Use when…" 开头的可判定触发条件）。

### 生效链路
1. **触发匹配**：Agent 接到任务 → 用任务描述匹配各 skill 的 description → 命中才装载正文。触发条件写"有用"没用，必须写成**可判定的场景**；
2. **入口不复制内容**：skill 可以只是入口——`agent-experience` 全文一句"Read and follow tool-design.md…so edit the rules there"，规则的家在随产品发布的文件里（一事实一家的延伸）；
3. **装载改变行为**：加载后 Agent 按剧本执行（评审先跑 change-scope、推送前对清单），这是"按任务装载"相对"全量常驻"的经济学意义。

### 23 个 skill 的价值分组（速查）
- **制度模板（🟢 骨架近乎可直接套用）**：`dsh-code-review`（评审五段式：定向→规则源→硬否决→人工检查→报告规范）、`dsh-pre-push-checks`（证据匹配清单）、`dsh-pr-description`（PR 模板）、`dsh-archive-agent-notes`、`dsh-doc-writing`、`dsh-prose-standard`
- **模式可仿（🟡 按你的域重写内容）**：`dsh-error-handling`、`dsh-ci-test-reliability`、`dsh-session-projection`、`dsh-client-ui-ux`、`dsh-responsive-ui`、`dsh-find-simplifications`、`dsh-create-upgrade-guide`、`dsh-public-content-check`、`dsh-merging-stacked-prs`、`dsh-speed-up-perf`、`dsh-trim-cot-leakage`、`agent-experience`、`record-browser-gif`、`dsh-translate-docs`（双语项目按需）
- **项目独有（🔴）**：`cordis-styling-nitpicking`（Cordis 三 P0）、`dsh-official-plugin-artwork`、`dsh-cua-macos-signing`

### 迁移判定
🟢 SKILL.md 格式 + "Use when" 触发条件写法 + 入口委托模式；🟡 为你的高频任务（部署、发布、迁移、评审）逐个写 skill；🔴 专有内容。**起手式**：先挑 3 个最痛的重复流程 skill 化。

---

## Installment 4：Gates 与 CI（机制 ④）

### 文件清单
- `scripts/run-gates.ts`：gate 聚合编排器（doc-quick / doc-sync / hygiene / typecheck / build / test:coverage 等聚合模式）
- `scripts/verify-*.ts`：约 **106 个**守门脚本
- `scripts/install-lefthook.mjs`：worktree 本地 pre-commit/pre-push 钩子
- `package.json` scripts：所有必须通过的命令入口

### 生效链路
1. **命令即强制**：宣称"完成"前必须 `build:check`；推送前走 `dsh-pre-push-checks`；CI 拥有穷尽矩阵（多平台、覆盖率门 `test:coverage`、另一 TypeScript major 交叉类型检查）；
2. **gate 设计标准**（可直接照搬的三条）：
   - 不变量必须接进**会被执行**的顶层 gate；
   - 每个 gate 必须证明**能拒绝一个真实反例**（负面对照）；
   - 失败信息 = 位置 + 证据 + 受支持的修复方向（机器可读，见 archify 收据样本 `viewer/evidence-path-conflict` → `supportedFixes`）；
3. **例外必须窄**："narrow, justified exceptions instead of disabling a rule globally"——不许因一处特例关掉整条规则；
4. **红线纪律**：绝不绕过测试失败或产品沙箱；凭据/沙箱导致的失败按最窄提权重试并留证据。

### 高价值 gate 速查（改造起点）
`verify-empty-catch`（空 catch 点名错误+理由）、`verify-no-unknown-casts`（禁硬转，存量基线只降不升）、`verify-md-links` + `doc-typecheck`（文档链接/代码块）、`verify-doc-budgets`（字数预算）、`verify-concrete-terms`（禁词）、`verify-export-jsdoc`（导出文档）。

### 迁移判定
🟢 设计标准三条 + 本地快/CI 穷尽的分层 + 报错契约；🟡 用你的栈（ESLint 自定义规则、AST 脚本、prettier、husky）重写 5–10 个最值钱的门，每个门配一个反例测试；🔴 绑定 DSH 结构的（runtime-closure、cordis-config 等）。

---

## Installment 5：Agent Notes 决策记忆（机制 ⑦）

### 文件清单
`.agents/notes/{proposed,implemented,rejected,archived}/{architecture,bug-fix,feature,process,simplification,testing}/YYYY-MM-DD-<slug>.md`（+ `.zh.md` + `.i18n.yaml` 三件套）；契约文档 `.agents/notes/README.md`；校验 `verify-agent-note-format`、`verify-archived-agent-notes`；管理流程 `dsh-archive-agent-notes`。

### 生效链路
1. **路径即状态**：目录四级=生命周期，`Status:` 行与所在目录由 gate 互检；移动目录=状态变更，须同次重写满足新骨架；
2. **骨架强制**：proposed（Problem/Proposal/**Alternatives considered**/Acceptance criteria/Risks）、implemented（Problem/**Decision**（现在时）/**Alternatives considered**/Consequences）、rejected（冻结提案+Status 行否决理由）；implemented 禁规划语体标题（gate 拒绝）；
3. **Alternatives 强制**："一个不记录'它打败了谁'的决策，会招来反复翻案"；且"recorded, never invented"——不许编造历史备选；
4. **事实同步**：implemented 笔记随代码事实在**同一 PR** 更新；归档封存后永久冻结（清单只增不删），不作现状依据；
5. **分歧管理**：Agent 不同意某条记录 = 设计讨论邀请（由人裁决），不是自动否决，更不许阳奉阴违。

### 迁移判定
🟢 **整套制度任何项目都缺**：`docs/adr/NNNN-<slug>.md` 或 `DECISIONS.md` + "被否备选及原因"强制章节 + 状态目录 + 冻结归档；🟡 自写约百行的格式校验（头部块、必备章节、状态/目录一致）；🔴 无。

**存在理由的实证**：`dependencies-over-hand-rolling` 笔记记录了"没人写下依赖政策 → AI 从模式推断出一条从未被决定过的'不要加依赖'规则"——没被记录的决策会被重新发明。

---

## Installment 6：i18n 与快照（机制 ⑥）

### i18n 三件套
`foo.md` + `foo.zh.md` + `foo.i18n.yaml`（按标题小节记录双侧内容哈希）。**生效**：动一侧，配对 gate 红，且能精确指出哪节漂移；修复=对侧最小补丁（"never re-translating whole files"）；术语以 `terminology.md` 为准。**诚实边界**：gate 自我声明"绿灯≠语义正确"——机械一致性归门，含义归评审。
**迁移**：🟡 仅双语项目建；"双语同权、逐文档定原文"与"最小补丁"原则通用；Agent 指令类文件仅英文（机器逐字消费，翻译制造漂移源）。

### 快照与期望输出
recorded-session 快照（keyless 回放，`-t` 过滤）；模型/用户可见的非平凡改动必须更新；agent-loop/事件变更**同 PR** 更新 TS+Python 双 SDK 期望输出；夹具必须 macOS/Linux 可回放——**修夹具，不修 normalizer**。
**迁移**：🟡 有 LLM 产出/外部可见行为的项目建（录制/回放分离，期望输出即契约）；🟢 "期望 diff 按行为变更评审"与"修数据不改断言器"两条原则无条件带走。

---

## Installment 7：PR / 流程层（机制 ④⑤②）

### 文件清单与生效
- **推送纪律**：`dsh-pre-push-checks`（②触发）；rebase 开 `rerere.enabled`；改写只许 `--force-with-lease`，远端动了即中止，永不裸 `--force`；merge-forward 仅 PR 作者显式要求
- **PR 模板三件套**：`dsh-pr-description`（含模块职责与依赖边表，评审对照真实 imports 核验）、`dsh-public-content-check`（扫 diff/提交信息/分支名的公开内容自查）、标签体系（一个 `kind/*` + 全部实质 `area/*`）
- **流程政策做成测试**：审批政策、Issue 管理、PR 催办都以测试形式编进 CI 静态门——"连流程政策都可执行化"
- **评审五段式**：`dsh-code-review`——定向（先跑改动面工具）→ 规则源 → 硬否决 6 条 → 人工语义检查 → 报告规范（缺陷四要素：位置/影响/证据/建议；blocker 与 nit 分开；被审 AI 逐条核实修或驳，禁表演性认同）
- **升级治理**：外部可感知破坏性变更**立即**记录升级指南（`dsh-create-upgrade-guide`）；合并前 checks 必须绿

### 迁移判定
🟢 全部纪律类（git 规则零成本照搬；PR 模板三件套今天就能上；"先定位改动面再读 diff"）；🟡 政策即测试按你的平台（GitHub/GitLab）重写；标签体系按团队裁剪。

---

## 附录 A：完整迁移清单（逐项标色）

### 目录/机制层
| 项 | 机制 | 判定 |
|---|---|---|
| AGENTS.md 分层树 + 多工具指针 | ① | 🟢 |
| 字数预算 manifest + gate | ① | 🟡 |
| SKILL.md 格式与触发写法 | ② | 🟢 |
| "改 X 前必读 Y"前置契约 | ③ | 🟢 |
| architecture/defensive/core-guidelines 内容 | ③ | 🟡 重写 |
| gate 设计标准（反例/报错契约/窄例外） | ④ | 🟢 |
| verify-* 脚本本体（106 个） | ④ | 🟡 重写 5–10 个 |
| lefthook 钩子链 | ④ | 🟡 换等价物 |
| 本地快/CI 穷尽分层 | ④ | 🟢 |
| 评审五段式 + 规则 ID 引用 | ⑤ | 🟢 |
| change-scope 改动面报告 | ⑤ | 🟡 git diff 复刻 |
| i18n 三件套 + 节哈希 | ⑥ | 🟡 双语项目按需 |
| 快照录制/回放 + 期望即契约 | ⑥ | 🟡 有模型产出才建 |
| 生成目录 + 新鲜度门 | ⑥ | 🔴 |
| Agent Notes 全套制度 | ⑦ | 🟢 |
| 笔记格式校验脚本 | ⑦ | 🟡 百行自写 |
| git 纪律（force-with-lease/rerere） | ⑦ | 🟢 |
| PR 模板三件套 + 标签体系 | ⑦ | 🟢 |
| 政策即测试（审批/Issue/催办） | ⑦ | 🟡 平台重写 |
| Cordis 注册语义 / session 治理 / vendoring / 双 SDK / 签名与图标 | ④⑥⑦ | 🔴 |

### 23 个 skill 逐项
🟢 `dsh-code-review` `dsh-pre-push-checks` `dsh-pr-description` `dsh-archive-agent-notes` `dsh-doc-writing` `dsh-prose-standard`
🟡 `dsh-error-handling` `dsh-ci-test-reliability` `dsh-session-projection` `dsh-client-ui-ux` `dsh-responsive-ui` `dsh-find-simplifications` `dsh-create-upgrade-guide` `dsh-public-content-check` `dsh-merging-stacked-prs` `dsh-speed-up-perf` `dsh-trim-cot-leakage` `agent-experience` `record-browser-gif` `dsh-translate-docs`（双语按需）
🔴 `cordis-styling-nitpicking` `dsh-official-plugin-artwork` `dsh-cua-macos-signing`

## 附录 B：三周落地节奏

- **第一周**：仓库根放 AGENTS.md（常驻规则，1–3 行+链接）；pre-commit 配 3 个最便宜检查（格式、尾换行、一个禁用模式）；立"证据匹配改动面"规矩
- **第二周**：高频任务逐个 skill 化（先挑 3 个最痛的）；建决策记录模板（**被否备选强制**）；PR 模板三件套上线
- **逐步**：守门家族按自己的栈重写，每个门配一个能拒绝的真实反例；双语/快照按项目性质决定是否建设

## 图索引（diagrams/）

| 文件 | 内容 |
|---|---|
| [dsh-dev-workflow.html](diagrams/dsh-dev-workflow.html) | 全流程 4 泳道 11 节点总图（人/Agent/守门/沉淀） |
| [dsh-dev-tools-overview.html](diagrams/dsh-dev-tools-overview.html) | 工具能力地图总览（点击角标节点下钻环节图） |
| [detail-1-context.html](diagrams/detail-1-context.html) | 环节① 上下文装载与指令投递 |
| [detail-2-implement.html](diagrams/detail-2-implement.html) | 环节② 编码实施：领域技能与代码纪律 |
| [detail-3-verify-gates.html](diagrams/detail-3-verify-gates.html) | 环节③ 验证与机器守门（三泳道） |
| [detail-4-record.html](diagrams/detail-4-record.html) | 环节④ 沉淀：决策/文档/翻译/快照/升级 |
| [detail-5-review.html](diagrams/detail-5-review.html) | 环节⑤ 评审与合并 |
| [migration-map-tree.html](diagrams/migration-map-tree.html) | 迁移地图：7 生效机制 × 三色判定 |

候选源文件（`*.json`）与 HTML 同目录，后续修改直接改候选后重新 finalize：

```sh
node D:/liuzhiqiang/repos/_archify-clone/archify/bin/archify.mjs \
  finalize workflow <候选>.json <输出>.html --quality showcase --json
```
