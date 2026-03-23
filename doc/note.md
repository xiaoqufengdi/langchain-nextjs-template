这是一个 LangChain.js + Next.js 的启动模板，展示了如何在 Next.js 项目中使用 LangChain 实现多种 AI 功能模式。
🏗️ 技术栈
前端框架: Next.js 15 (App Router)
AI 框架: LangChain.js 0.3.x
UI 库: React + Tailwind CSS + shadcn/ui 组件
部署平台: Vercel (Edge Functions)
包管理器: Yarn 3.5.1
向量数据库: Supabase
流式处理: Vercel AI SDK
🎯 核心功能模块
1. 简单聊天 (/app/api/chat/route.ts)
   基于 ChatOpenAI 的简单对话机器人
   使用提示词模板（海盗角色 Patchy）
   支持流式响应
   使用 LangChain Expression Language (LCEL)
2. 结构化输出 (/app/api/chat/structured_output/route.ts)
   使用 OpenAI Function Calling
   通过 Zod 定义输出 Schema
   返回结构化数据（语气、实体、字数等）
3. Agent 代理 (/app/api/chat/agents/route.ts)
   使用 LangGraph 的 ReAct Agent
   集成工具：SerpAPI（搜索）、Calculator（计算器）
   支持显示中间步骤
   角色设定：会说话的鹦鹉 Polly
4. RAG 检索 (/app/api/chat/retrieval/route.ts)
   检索增强生成（Retrieval Augmented Generation）
   使用 Supabase 向量存储
   包含文档上传功能（/app/api/retrieval/ingest/route.ts）
   支持对话历史的多轮问答
   角色设定：充满活力的小狗 Dana
5. RAG Agent (/app/api/chat/retrieval_agents/route.ts)
   结合 Agent 和 RAG
   将检索器包装成工具
   自动决定何时检索信息
   角色设定：机器人 Robbie
6. React Server Components (/app/ai_sdk/)
   使用 LangChain.js 和 AI SDK 的 RSC 示例
   包含 Agents 和 Tools 两个子示例
   展示复杂的流式应用架构
7. LangGraph (/app/langgraph/)
   展示 LangGraph 框架的使用
   自定义状态图（StateGraph）
   支持线程管理、消息编辑、分支选择
   可回退到历史状态
8. 项目结构
```text
app/
├── api/
│   ├── chat/              # 各种聊天 API 端点
│   └── retrieval/ingest/  # 文档上传和向量化
├── agents/                # Agent 示例页面
├── structured_output/     # 结构化输出页面
├── retrieval/            # RAG 检索页面
├── retrieval_agents/     # RAG Agent 页面
├── ai_sdk/               # RSC 示例
└── langgraph/            # LangGraph 示例

components/
├── ChatWindow.tsx        # 通用聊天窗口组件
├── ChatMessageBubble.tsx # 消息气泡
├── Navbar.tsx            # 导航栏
└── ui/                   # shadcn/ui 组件

```