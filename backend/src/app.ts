import express from "express";
import cors from "cors";
import { logger } from "./utils/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRouter from "./routes/auth.js";
import hotelRouter from "./routes/hotel.js";
import roomRouter from "./routes/room.js";
import qrRouter from "./routes/qr.js";
import chatRouter from "./routes/chat.js";

export const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/hotel", hotelRouter);
app.use("/api/room", roomRouter);
app.use("/api/qr", qrRouter);
app.use("/api/chat", chatRouter);

app.use(errorHandler);
