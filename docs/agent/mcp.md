# MCP

> 模型上下文协议：本质上是定义标准的工具（Tools）。





## 适配器（代理）

> 对于 Claude Code / OpenCode 等原生支持 MCP 的 Agent，想要实现降低 mcp 工具 tokens 的需求，只能配置一个 mcp proxy（同时要支持 search/call 元工具功能）。

### [pi-mcp-adapter](https://github.com/nicobailon/pi-mcp-adapter)

> Use MCP servers with [Pi](https://github.com/badlogic/pi-mono/) without burning your context window.
>
> PI 1.0 原生支持 MCP。

pi agent 原生不支持 mcp 协议，通过 Extension 机制，**实现 MCP Client 协议**：

- 注册单个 `mcp `代理工具（懒加载形式），读取 `.mcp.json` 等文件（配置多个mcp server ），管理 MCP 服务进程。

更详细信息见 [pi mcp 扩展](./pi.md#pi-mcp-adapter)。

### 