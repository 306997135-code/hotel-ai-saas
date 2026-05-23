import "dotenv/config";
import "express-async-errors";
import http from "node:http";
import { app } from "./app.js";
import { prisma } from "./utils/prisma.js";
import { logger } from "./utils/logger.js";

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

// 创建 http server，以便后面挂载 WebSocket
const server = http.createServer(app);

import { wss } from "./services/chat.js";
server.on("upgrade", (req, socket, head) => {
  wss.handleUpgrade(req, socket as any, head, (ws) => {
    wss.emit("connection", ws, req);
  });
});

server.listen(PORT, () => {
  logger.info(`🚀 Backend listening on http://0.0.0.0:${PORT}`);
});

process.on("SIGINT", async () => {
  logger.info("🛑 Shutting down...");
  await prisma.$disconnect();
  server.close(() => process.exit(0));
});
