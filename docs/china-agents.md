# 国产 AI 适配 / China-market agents

雪獒在 Orca 的 ACP 适配层之上，新增了两个面向中国市场的 agent，并给已有的国产 agent 补上了
产品名级别的入口。

Xueao adds two China-market agents on top of Orca's ACP adapter layer, and gives the
Chinese agents already shipped a product-named entry in the picker.

---

## 新增的 agent / New agents

### `workbuddy` — WorkBuddy Code（腾讯）

| | |
|---|---|
| CLI | `codebuddy`（短别名 `cbc`） |
| 安装 | `npm install -g @tencent-ai/codebuddy-code` |
| ACP 启动 | `codebuddy --acp`（stdio NDJSON） |
| 配置目录 | `~/.codebuddy` |
| 最低版本 | `2.121.0` |
| 官网 | https://www.workbuddy.cn |

**与 Orca 的 `codebuddy` 条目的关系**：两者指向同一个 CLI、同一套配置目录、同一份会话存储。
`codebuddy` 是技术别名，`workbuddy` 是产品名——中国用户搜索的是「WorkBuddy」，不是
「CodeBuddy」。两个条目可以共存，也可以只留一个。

**权限模式映射**：

| 雪獒模式 | WorkBuddy 模式 |
|---|---|
| `ask` | `default` |
| `accept-edits` | `acceptEdits` |
| `auto` | `auto` |
| `full-access` | `fullAccess` |

> 注意：WorkBuddy 的 `bypassPermissions` 模式在执行高危命令前仍会询问；`fullAccess` 才是什么都不问。

**协议细节**：

- 工具名在 `_meta['codebuddy.ai/toolName']`，不在 `title` 里。`title` 装的是调用的输入内容。
- Shell 结果是一整段文本（`Stdout: …\nStderr: …\nExit Code: N\nSignal: …`），方言把它拆回
  stdout / stderr / exitCode 三个字段。
- 参数流式传输期间，每个 update 都带着最新的 JSON 片段作为文本内容，没有 status 也没有输出——
  那是输入回显，不是结果，不能当结果渲染。

---

### `qwen-office` — 千问办公 QwenWork（阿里）

| | |
|---|---|
| CLI | `qoderclicn`（国内版）/ `qodercli`（国际版） |
| 安装 | `npm install -g @qodercn-ai/qoderclicn` |
| ACP 启动 | `qoderclicn --acp`（stdio JSON-RPC） |
| 配置目录 | `~/.qoder-cn` |
| 登录 | `qoderclicn login`（打开浏览器） |
| 官网 | https://qwenwork.cn |

**为什么单独做，而不是复用 `qwen-code`？**

通义千问（`qwen-code`）和千问办公（`qwen-office`）是**两个不同的产品**：账号不同、登录态不同、
模型清单不同、专家套件体系不同。一个的会话不能用另一个恢复。Orca 的文档里也明确写了
「qwen-office 与 qwen-code 是不同的 Provider 类型，不要混用配置或登录状态」。

**为什么不用 `qoder` 那条？**

`qoder` 指的是 Qoder CLI 的国际版（`qodercli`），`qoder-cn` 指国内版（`qoderclicn`）。
千问办公用的是**国内版 Qoder CLI**，所以这里新增 `qwen-office` 而不是复用 `qoder-cn`：
产品名不同，暴露给用户的能力边界也不同。

**权限模式映射**：

| 雪獒模式 | QwenWork 模式 |
|---|---|
| `ask` | `default` |
| `accept-edits` | `acceptEdits` |
| `full-access` | `bypassPermissions` |
| `plan` | `plan` |

**协议细节**：

- 工具名在 `_meta.qoder.toolName`。`title` 装的是人类可读的输入（`echo hello`），
  `kind` 只有 `execute` / `search` / `edit` 这种粗分类——读这两个都会把不同的 shell 工具混成一个。
- 完成帧的 `rawOutput` 是**纯字符串**；长命令的流式字节走 `_meta.terminal_output.data`。
  两者不能折叠到同一张卡片里。
- 退出码是独立的一帧（`_meta.qoder.terminal_exit`）。没收到退出码的完成帧是「成功但退出码未知」，
  不是失败。
- 模型清单随 `session/new` 一起回来（`models.availableModels`），同时也在标准
  `configOptions` 通道里重复一份，所以不需要额外的列出会话。
- **按需认证**：登录后 `session/new` 直接成功，不需要先调 `authenticate`；只有报
  `-32000 Authentication required` 时才认证并重试一次。

---

## 已有国产 agent 的产品名入口 / Product-named entries

`src/shared/agent-launch/catalog/xueao-tui-agent-config.ts` 里给这些 agent 补了中文显示名：

| agent id | 中文名 | 英文名 | CLI |
|---|---|---|---|
| `workbuddy` | WorkBuddy Code | WorkBuddy Code | `codebuddy` |
| `qwen-office` | 千问办公 | QwenWork | `qoderclicn` |
| `qwen-code` | 通义千问 | Qwen Code | `qwen` |
| `codebuddy` | CodeBuddy | CodeBuddy | `codebuddy` |
| `kimi` | Kimi Code | Kimi Code | `kimi` |
| `zcode` | ZCode | ZCode | `zcode` |
| `dsh` | DeepSeek | DeepSeek Harness | `dsh` |
| `minimax` | MiniMax | MiniMax | — |
| `mimo-code` | MiMo Code | MiMo Code | — |

英文界面仍然显示英文名（和 Orca 保持一致，因为快捷键绑定、脚本这些共享界面不该本地化）；
中文界面显示中文名。

---

## 安装与登录 / Install and sign in

`src/main/agent-cn/xueao-cn-agent-setup-commands.ts` 维护了这批 agent 的安装命令和登录命令，
界面在检测不到 CLI 时会直接把对应命令给用户。

```ts
{
  agent: 'qwen-office',
  displayNameZh: '千问办公',
  loginCommand: ['qoderclicn', 'login'],
  installCommand: 'npm install -g @qodercn-ai/qoderclicn',
  npmPackage: '@qodercn-ai/qoderclicn',
  homepage: 'https://qwenwork.cn'
}
```

---

## 凭证处理 / Credential handling

雪獒**不读取、不复制、不存储**任何 agent 的凭证。

- CLI 的登录状态留在 CLI 自己的配置目录里（`~/.codebuddy`、`~/.qoder-cn`）。
- 雪獒只是把该目录设为环境变量，让 CLI 自己去找。
- 无头部署（CI、远程主机）可以用 CLI 官方支持的环境变量：
  - `CODEBUDDY_API_KEY`
  - `QODERCN_PERSONAL_ACCESS_TOKEN`（在 https://qoder.cn/account/integrations 创建）

---

## 新增一个 agent 的完整步骤 / Adding an agent

1. **写方言** —— `src/main/acp/acp-dialects/<name>-dialect.ts`
   导出 `AcpDialect`，重点是 `toolName`（工具名藏在哪）和 `normalizeToolUpdate`（结果长什么样）。
2. **写启动规格** —— `src/main/<name>/<name>-acp-launch-spec.ts`
   导出 `AcpLaunchSpec`：命令名、参数、权限模式映射、账号目录、模型发现方式。
3. **注册** —— 把规格加进 `src/main/acp/launch/acp-launch-registry.ts` 的 `ACP_LAUNCH_SPECS`。
4. **加类型** —— 在 `src/shared/agent-launch/catalog/tui-agent.ts` 的 `TuiAgent` 联合类型里加一行。
5. **加显示名** —— `src/shared/agent-launch/catalog/tui-agent-display-names.ts`。
6. **加检测配置** —— `src/shared/agent-launch/catalog/tui-agent-config.ts` 的 `TUI_AGENT_CONFIG_SOURCE`，
   填 `detectCmd`、`promptInjectionMode` 等。
7. **加安装/登录命令** —— `src/shared/agent-session/lifecycle/launch/agent-session-setup-commands.ts`。
8. **写指令交付** —— 在 `src/main/acp/launch/acp-instructions.ts` 里加 `deliver<Name>Instructions`。
9. **加测试** —— 方言的行为用夹具测，规格的字段用单测测。

雪獒新增的两个 agent 走的是同一套流程，区别只是它们在 `agent-cn/` 下额外做了一层
产品名归拢（`xueao-cn-launch-specs.ts`）。

---

## overlay/：对上游文件的改动 / Changes to upstream files

上面第 3～7 步要改的是**上游已有的文件**。这些改动不能只放在雪獒自己的目录里——那样
上游的注册表根本看不到新 agent，程序跑起来等于没接。

所以本仓库用 `overlay/` 存放这些文件的**改后版本**：

```
overlay/
  src/main/acp/launch/acp-launch-registry.ts                        # 注册两个新规格
  src/shared/agent-launch/catalog/tui-agent.ts                       # TuiAgent 联合类型 +2
  src/shared/agent-launch/catalog/tui-agent-display-names.ts         # 英文显示名 +2
  src/shared/agent-launch/catalog/tui-agent-config.ts                # 检测配置 +2
  src/shared/agent-session/lifecycle/launch/agent-session-setup-commands.ts  # 安装/登录命令 +2
```

`scripts/publish.py` 推送时会把这些文件放到它们的**上游路径**上，覆盖 fork 里的原版。
主目录（`src/`）放的是**新增文件**，路径和上游不冲突。

### 改上游文件的标准流程

```bash
# 1. 取上游原版
curl -sSL https://raw.githubusercontent.com/stablyai/orca/main/<path> -o overlay/<path>

# 2. 改

# 3. 校验语法
node --experimental-strip-types --check overlay/<path>

# 4. 推送（publish.py 会自动分两批：新增文件 + overlay 覆盖）
python3 scripts/publish.py --token <token>
```

> overlay 里存的是**完整文件**，不是 diff。这样即使上游改了同一个文件，冲突也一目了然，
> 不会像 rebase 那样把改动搅在一起。
