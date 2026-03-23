# 🦜️🔗 LangChain + Next.js 入门模板

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/langchain-ai/langchain-nextjs-template)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flangchain-ai%2Flangchain-nextjs-template)

本模板用于搭建 LangChain.js + Next.js 的入门应用。它展示了如何使用和组合 LangChain 模块来实现多种使用场景：

- [简单聊天](/app/api/chat/route.ts)
- [从 LLM 调用返回结构化输出](/app/api/chat/structured_output/route.ts)
- [使用 Agent 回答复杂的多步骤问题](/app/api/chat/agents/route.ts)
- [使用链和向量存储进行检索增强生成（RAG）](/app/api/chat/retrieval/route.ts)
- [使用 Agent 和向量存储进行检索增强生成（RAG）](/app/api/chat/retrieval_agents/route.ts)

大多数示例使用 Vercel 的 [AI SDK](https://github.com/vercel-labs/ai) 将 token 流式传输到客户端并显示传入的消息。

Agent 使用 [LangGraph.js](https://langchain-ai.github.io/langgraphjs/)，这是 LangChain 构建智能体工作流的框架。它们使用预配置的辅助函数来最小化样板代码，但你可以根据需要替换为自定义图。

https://github.com/user-attachments/assets/e389e4e4-4fb9-4223-a4c2-dc002c8f20d3

它对免费套餐也很友好！查看下面的[打包大小统计](#-bundle-size)。

你可以在以下地址查看此仓库的托管版本：https://langchain-nextjs-template.vercel.app/

## 🚀 快速开始

首先，克隆此仓库并下载到本地。

接下来，你需要在仓库的 `.env.local` 文件中设置环境变量。将 `.env.example` 文件复制到 `.env.local`。
要开始使用基本示例，你只需要添加 DeepSeek API 密钥（已默认配置）。

因为此应用旨在运行在无服务器 Edge Functions 中，请确保将 `LANGCHAIN_CALLBACKS_BACKGROUND` 环境变量设置为 `false`，以确保在使用 [LangSmith 追踪](https://docs.smith.langchain.com/) 时追踪能够完成。

接下来，使用你偏好的包管理器（例如 `yarn`）安装所需的包。

现在你可以运行开发服务器了：

```bash
yarn dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看结果！向机器人提问，你将看到流式响应：

![用户和 AI 之间的流式对话](/public/images/chat-conversation.png)

你可以通过修改 `app/page.tsx` 开始编辑页面。编辑文件时页面会自动更新。

后端逻辑位于 `app/api/chat/route.ts`。你可以在这里修改提示词和模型，或添加其他模块和逻辑。

## 🧱 结构化输出

第二个示例展示了如何使用 OpenAI Functions 让模型根据特定模式返回输出。点击导航栏中的 `结构化输出` 链接尝试：

![用户和 AI Agent 之间的流式对话](/public/images/structured-output-conversation.png)

此示例中的链使用 [流行的 Zod 库](https://zod.dev) 构建模式，然后以 OpenAI 期望的格式进行格式化。
它将该模式作为函数传递给 OpenAI 并传递 `function_call` 参数，强制 OpenAI 以指定格式返回参数。

对于更多详细信息，[查看此文档页面](https://js.langchain.com/docs/how_to/structured_output)。

**注意：** 本模板已适配 DeepSeek API，使用 `JsonOutputParser` 替代 `withStructuredOutput`，无需依赖 OpenAI Functions。

## 🦜 Agent 代理

要尝试 Agent 示例，你需要通过在 `.env.local` 中设置 `SERPAPI_API_KEY` 给 Agent 访问互联网的权限。
如果还没有，请前往 [SerpAPI 网站](https://serpapi.com/) 获取 API 密钥。

然后你可以点击 `Agent` 示例并尝试问它更复杂的问题：

![用户和 AI Agent 之间的流式对话](/public/images/agent-conversation.png)

此示例使用 [预构建的 LangGraph Agent](https://langchain-ai.github.io/langgraphjs/tutorials/quickstart/)，但你也可以自定义自己的 Agent。

## 🐶 检索增强生成（RAG）

检索示例都使用 Supabase 作为向量存储。但是，你可以通过修改 `app/api/retrieval/ingest/route.ts`、`app/api/chat/retrieval/route.ts` 和 `app/api/chat/retrieval_agents/route.ts` 下的代码来替换为其他支持的向量存储。

对于 Supabase，请按照 [这些说明](https://js.langchain.com/docs/integrations/vectorstores/supabase) 设置你的数据库，然后获取数据库 URL 和私钥并粘贴到 `.env.local`。

然后你可以切换到 `检索` 和 `检索 Agent` 示例。默认文档文本来自 LangChain.js 检索用例文档，但你可以将其更改为任何你想要的文本。

对于给定的文本，你只需要按一次 `上传`。再次按压将重新导入文档，导致重复。你可以通过导航到控制台并运行 `DELETE FROM documents;` 来清除 Supabase 向量存储。

分割、嵌入和上传一些文本后，你就可以开始提问了！

有关检索链的更多信息，[请参阅此页面](https://js.langchain.com/docs/tutorials/rag)。
此处使用的对话检索链的具体变体是使用 LangChain 表达式语言（LCEL）组合的，你可以在 [此处](https://js.langchain.com/docs/how_to/qa_sources/) 了解更多信息。此链示例还将通过响应头返回引用的源。

有关检索 Agent 的更多信息，[请参阅此页面](https://langchain-ai.github.io/langgraphjs/tutorials/rag/langgraph_agentic_rag/)。

## 📦 打包大小

LangChain 本身的打包大小很小。压缩和分块后，对于 RAG 用例，LangChain 使用 37.32 KB 的代码空间（截至 [@langchain/core 0.1.15](https://npmjs.com/package/@langchain/core)），不到 Vercel 免费套餐 Edge Function 分配的 1 MB 的 4%：

![](/public/images/bundle-size.png)

此包默认设置了 [@next/bundle-analyzer](https://www.npmjs.com/package/@next/bundle-analyzer) - 你可以通过运行来交互式地探索打包大小：

```bash
$ ANALYZE=true yarn build
```

## 📚 学习更多

`app/api/chat/route.ts` 和 `app/api/chat/retrieval/route.ts` 文件中的示例链使用 [LangChain 表达式语言（LCEL）](https://js.langchain.com/docs/concepts#langchain-expression-language) 将不同的 LangChain.js 模块组合在一起。你也可以集成其他检索器、Agent、预配置的链等，但请记住 `HttpResponseOutputParser` 是直接与模型输出一起使用的。

要了解有关使用 LangChain.js 可以做的更多事情，请在此处查看文档：

- https://js.langchain.com/docs/

## ▲ 在 Vercel 上部署

准备就绪后，你可以在 [Vercel 平台](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) 上部署你的应用。

查看 [Next.js 部署文档](https://nextjs.org/docs/deployment) 了解更多信息。

## 感谢！

感谢阅读！如果你有任何问题或评论，请在 Twitter 上联系我们 [@LangChainAI](https://twitter.com/langchainai)，或 [点击这里加入我们的 Discord 服务器](https://discord.gg/langchain)。
