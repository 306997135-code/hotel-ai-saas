import { LLMProvider } from "./base.js";
import axios from "axios";

export class LlamaProvider implements LLMProvider {
  private baseUrl: string;
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  async chat({ userMessage }: any): Promise<string> {
    const resp = await axios.post(`${this.baseUrl}/api/chat`, {
      model: "llama2",
      messages: [{ role: "user", content: userMessage }],
      stream: false,
    });
    return resp.data.message?.content?.trim() ?? "No reply.";
  }
}
