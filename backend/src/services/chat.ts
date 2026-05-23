import { WebSocketServer, WebSocket } from "ws";
import { IncomingMessage } from "http";
import jwt from "jsonwebtoken";
import { prisma } from "../utils/prisma.js";
import { logger } from "../utils/logger.js";
import { LLMProvider } from "./llm/base.js";

let llm: LLMProvider;
if (process.env.LLM_PROVIDER === "openai") {
  const { OpenAIProvider } = await import("./llm/openai.js");
  llm = new OpenAIProvider(process.env.OPENAI_API_KEY!);
} else {
  const { LlamaProvider } = await import("./llm/llama.js");
  llm = new LlamaProvider(process.env.OLLAMA_URL!);
}

/** 客户端元数据 */
interface ClientMeta {
  userId: string;
  hotelId: string;
  roomId: string;
  ws: WebSocket;
  lastMsgTs: number;
}

/** 所有在线连接 */
const clients = new Map<string, ClientMeta>();

export const wss = new WebSocketServer({ noServer: true });

wss.on("connection", (ws: WebSocket, request: IncomingMessage) => {
  const url = new URL(request.url ?? "", `http://${request.headers.host}`);
  const token = url.searchParams.get("token");
  const hotelId = url.searchParams.get("hotelId");
  const roomId = url.searchParams.get("roomId");

  if (!hotelId || !roomId) {
    ws.close(1008, "Missing params");
    return;
  }

  // token 可为空（匿名访客），若有则验证
  let userId = `guest-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  if (token) {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
      userId = payload.sub;
    } catch (e) {
      ws.close(1008, "Invalid token");
      return;
    }
  }

  const clientKey = `${userId}-${hotelId}-${roomId}`;
  clients.set(clientKey, { userId, hotelId, roomId, ws, lastMsgTs: 0 });
  logger.info(`WebSocket connected: ${clientKey}`);

  ws.on("message", async (raw) => {
    const client = clients.get(clientKey);
    if (!client) return;

    const now = Date.now();
    if (now - client.lastMsgTs < 2000) {
      ws.send(JSON.stringify({ type: "error", message: "Too fast" }));
      return;
    }
    client.lastMsgTs = now;

    let msg: any;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      ws.send(JSON.stringify({ type: "error", message: "Invalid JSON" }));
      return;
    }

    if (msg.type !== "user_msg" || !msg.content) return;

    // 记录访客消息
    await prisma.chatMessage.create({
      data: {
        sender: "GUEST",
        content: msg.content,
        hotelId,
        roomId,
      },
    });

    // 调用 LLM（自动翻译+回答）
    const reply = await llm.chat({
      hotelId,
      roomId,
      userMessage: msg.content,
    });

    // 记录机器人回复
    await prisma.chatMessage.create({
      data: {
        sender: "BOT",
        content: reply,
        hotelId,
        roomId,
      },
    });

    // 广播给同房间所有连接（包括员工端）
    for (const [, c] of clients.entries()) {
      if (c.hotelId === hotelId && c.roomId === roomId) {
        c.ws.send(
          JSON.stringify({
            type: "bot_msg",
            content: reply,
            timestamp: Date.now(),
          })
        );
      }
    }
  });

  ws.on("close", () => {
    clients.delete(clientKey);
    logger.info(`WebSocket closed: ${clientKey}`);
  });
});
