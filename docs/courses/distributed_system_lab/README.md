# MIT 6.824 分布式系统（现编号 6.5840）

MIT 的研究生核心课程，讲**容错分布式系统**的抽象、实现与证明。课程最大的特点是：每个抽象都配一个 Go 语言的实现 lab，从 MapReduce 一路写到分片 KV 存储。2023 年起 MIT EECS 重新编号，课程现名 **6.5840**，内容不变，2026 春季学期仍在开设（[官方课程主页](https://pdos.csail.mit.edu/6.824)，2020 年的课程视频在 YouTube 上仍是最主流的学习材料）。

## 课程主线：一个循环引出整个领域

这门课开篇就用一条循环链解释"大数据存储为什么最终长成分布式系统"：

> Performance → Sharding（性能要求分片）→ Faults（分片带来故障面）→ Tolerance（需要容错）→ Replication（复制实现容错）→ **Inconsistency（复制引入不一致）** → Low Performance（强一致性拖慢性能）→ 循环回到起点

分布式系统的全部技术，本质上都在这条循环链上找平衡点。详见课堂推导笔记 [GFS 与主备复制](02_replication/distributed_fs.md)。

## 课程内容

按 2026 春季课程表组织，论文对应每讲的必读材料：

### 1. 基础与编程模型（Lab 1: MapReduce）

| 讲次 | 笔记 | 论文 |
|---|---|---|
| Introduction | [MapReduce](01_basics/mapreduce.md) | MapReduce (2004) |
| RPC and Threads | [RPC 与线程](01_basics/rpc_threads.md) | Go 语言教程 |
| Go patterns | [Go 并发模式](01_basics/go_patterns.md) | The Go Programming Language and Environment |

### 2. 容错与复制（Lab 2: KV Server；Lab 3: Raft）

| 讲次 | 笔记 | 论文 |
|---|---|---|
| GFS | [GFS 与主备复制](02_replication/distributed_fs.md) | The Google File System (2003) |
| Paxos | [Paxos](02_replication/paxos.md) | Paxos Made Simple (2001) |
| Raft (1)(2) | [Raft](02_replication/raft.md) | In Search of an Understandable Consensus Algorithm (2014) |
| Chain Replication | [链式复制](02_replication/chain_replication.md) | Chain Replication for Supporting High Throughput and Availability (2004) |
| Zookeeper | [Zookeeper](02_replication/zookeeper.md) | ZooKeeper: Wait-free Coordination (2010) |

### 3. 一致性理论

| 讲次 | 笔记 | 论文 |
|---|---|---|
| Consistency and Linearizability | [线性一致性](03_consistency/linearizability.md) | Herlihy & Wing: Linearizability (1990) |

### 4. 事务与大规模数据系统（Lab 4: KV Raft；Lab 5: Sharded KV）

| 讲次 | 笔记 | 论文 |
|---|---|---|
| Distributed Transactions | [分布式事务](04_storage_transactions/distributed_transactions.md) | 6.033 教材 ch.9 |
| Spanner | [Spanner](04_storage_transactions/spanner.md) | Spanner: Google's Globally-Distributed Database (2012) |
| Optimistic Concurrency Control | [乐观并发控制（FaRM）](04_storage_transactions/optimistic_concurrency.md) | No compromises: Distributed Transactions with Consistency, Availability, and Performance (2015) |
| Cache Consistency | [Memcached：Facebook 的缓存一致性](04_storage_transactions/memcached.md) | Scaling Memcache at Facebook (2013) |

### 5. 验证与前沿（Final Project）

| 讲次 | 笔记 | 论文 |
|---|---|---|
| Verification of distributed systems | [分布式系统形式化验证（IronFleet）](05_frontiers/ironfleet.md) | IronFleet (2015) |
| AWS Lambda | [AWS Lambda](05_frontiers/aws_lambda.md) | On-demand Container Loading (2023) |
| Ray | [Ray](05_frontiers/ray.md) | Ray: A Distributed Framework (2021) |
| Fork Consistency | [Fork 一致性（SUNDR）](05_frontiers/sundr.md) | SUNDR (2004) |
| Peer-to-peer | [比特币：P2P 共识](05_frontiers/bitcoin.md) | Bitcoin: A Peer-to-Peer Electronic Cash System (2008) |
| Byzantine Fault Tolerance | [拜占庭容错（PBFT）](05_frontiers/bft.md) | Practical Byzantine Fault Tolerance (1999) |

## 参考资料

- [官方课程主页与讲义](https://pdos.csail.mit.edu/6.824)（schedule、lecture notes、labs 全部公开）
- [MIT 6.824 2020 课程视频（YouTube）](https://www.youtube.com/playlist?list=PLrw6a1wE39_tb2fErI4-WkMbsvGQk9_UB)
- Labs（Go 实现）：Lab 1 MapReduce → Lab 2 KV Server → Lab 3 Raft → Lab 4 KV Raft → Lab 5 Sharded KV
