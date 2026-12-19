# 分布式共识

**共识（consensus）**：让分布式系统中所有节点对某件事达成一致。它是构建容错分布式系统最重要的抽象之一——主选举、分布式锁、数据库复制、消息去重，底层都是共识问题。

## 理论框架：先读 DDIA 第 9 章

本板块的笔记是 [《数据密集型系统设计》第 9 章笔记 —— 一致性与共识](../books/data_intensive_system_book/9_consistency_consensus.md) 的专题展开，建议先读它建立整体框架：

- **[一致性保证 / 线性一致性](../books/data_intensive_system_book/9_consistency_consensus.md)**：最强的一致性模型是什么、依赖它的场景（锁、领导选举、唯一性约束）、CAP 定理与延迟代价；
- **[顺序保证](../books/data_intensive_system_book/9_consistency_consensus.md)**：因果顺序、序列号顺序、兰伯特时间戳、全序广播；
- **[分布式事务与共识](../books/data_intensive_system_book/9_consistency_consensus.md)**：2PC、Paxos/Raft/Viewstamped Replication、成员变更、ZooKeeper 与 etcd 等共识系统。

## 板块笔记

| 笔记 | 内容 | 与 DDIA 第 9 章的关联 |
|---|---|---|
| [分布式一致性](consistency.md) | CAP 理论的工程化理解、一致性模型分级 | 「线性一致性」「CAP定理」小节的展开 |
| [Raft 算法](raft_paper.md) | 领导者选举、日志复制、安全性约束、状态机流转 | 「分布式事务与共识」中 Raft 的论文精读 |
| [Apache Ratis](apache_ratis.md) | Java 生态可定制化的 Raft 协议实现（TermIndex、状态机接口） | Raft 的工程实现参考 |
| [逻辑时钟（Lamport 时间戳）](lamport_timestamp.md) | 为什么绝对时间不可靠、如何用逻辑时钟给事件排序 | 「序列号顺序 —— 兰伯特时间戳」小节的展开 |
| [分布式 ID 生成算法](distributed_id_generator.md) | 全局唯一 ID 的核心需求与 Snowflake 等方案 | 「非因果序列号生成器」的工程视角 |
| [MIT 6.824：GFS 与主备复制](../courses/distributed_system_lab/02_replication/distributed_fs.md) | GFS、主备复制（primary-backup）、split-brain 问题（课程现编号 6.5840，笔记在「课程」板块） | 主备复制与共识动机的课堂推导 |

## 阅读路径

1. **建立框架**：DDIA 第 9 章笔记（一致性 → 顺序 → 共识）；
2. **理解工程化取舍**：[分布式一致性](consistency.md)（CAP 与一致性模型）；
3. **吃透一个共识协议**：[Raft 算法](raft_paper.md)，再看 Java 实现 [Apache Ratis](apache_ratis.md)；
4. **补齐时序与 ID 两个支撑主题**：[逻辑时钟](lamport_timestamp.md)、[分布式 ID 生成](distributed_id_generator.md)；
5. **课程视角串联**：[MIT 6.824 分布式系统课程](../courses/distributed_system_lab/README.md)（在「课程」板块）。

## 待补充

- **ZooKeeper、Etcd 专题**：源笔记为占位/无实质内容（见仓库根 `blog_md_skipped_stubs.md`），目前 DDIA 第 9 章「分布式事务与共识」中的共识系统小节可作替代阅读。
