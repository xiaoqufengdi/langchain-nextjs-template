import { NextRequest, NextResponse } from "next/server";

import { z } from "zod";

import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";

export const runtime = "edge";

const TEMPLATE = `Extract the requested fields from the input.

The field "entity" refers to the first mentioned entity in the input.

Input:

{input}

Please format your response as JSON with the following schema:
tone: positive | negative | neutral
entity: string
word_count: number
chat_response: string
final_punctuation: string (optional)
`;

/**
 * This handler initializes and calls a structured output chain using ZodOutputParser.
 * Unlike withStructuredOutput which uses OpenAI Functions, this approach works with
 * DeepSeek API and other compatible models.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = body.messages ?? [];
    const currentMessageContent = messages[messages.length - 1].content;

    const prompt = PromptTemplate.fromTemplate(TEMPLATE);
    
    /**
     * Using ChatOpenAI with DeepSeek configuration
     */
    const model = new ChatOpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY,
      temperature: 0.8,
      model: "deepseek-chat",
      configuration: {
        baseURL: "https://api.deepseek.com",
      },
    });

    /**
     * We use Zod (https://zod.dev) to define our schema for convenience,
     * but you can pass JSON schema if desired.
     */
    const schema = z
      .object({
        tone: z
          .enum(["positive", "negative", "neutral"])
          .describe("The overall tone of the input"),
        entity: z.string().describe("The entity mentioned in the input"),
        word_count: z.number().describe("The number of words in the input"),
        chat_response: z.string().describe("A response to the human's input"),
        final_punctuation: z
          .optional(z.string())
          .describe("The final punctuation mark in the input, if any."),
      })
      .describe("Should always be used to properly format output");

    /**
     * Use ZodOutputParser to parse the model's JSON response
     * This approach works with DeepSeek API without requiring function calling
     */
    const parser = new JsonOutputParser<z.infer<typeof schema>>();

    /**
     * Returns a chain with the model and parser.
     */
    const chain = prompt.pipe(model).pipe(parser);

    const result = await chain.invoke({
      input: currentMessageContent,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.status ?? 500 });
  }
}
