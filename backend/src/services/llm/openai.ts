import { LLMProvider } from "./base.js";
import { Configuration, OpenAIApi } from "openai";

export class OpenAIProvider implements LLMProvider {
  private client: OpenAIApi;
  constructor(apiKey: string) {
    const config = new Configuration({ apiKey });
    this.client = new OpenAIApi(config);
  }

  async chat({ userMessage }: any): Promise<string> {
    const resp = await this.client.createChatCompletion({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: userMessage }],
    });
    return resp.data.choices[0].message?.content?.trim() ?? "No reply.";
  }
}
