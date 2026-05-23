import { Router } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { prisma } from "../utils/prisma.js";

const router = Router();
router.use(authMiddleware);

/**
 * 获取当前酒店全部房间（含 QR 信息）
 */
router.get("/", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });
  const hotel = await prisma.hotel.findFirstOrThrow({
    where: { ownerId: req.user.id },
  });
  const rooms = await prisma.room.findMany({
    where: { hotelId: hotel.id },
    include: { qrCode: true },
  });
  res.json({ rooms });
});

/**
 * 创建房间
 */
router.post("/", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });
  const { number } = req.body;
  const hotel = await prisma.hotel.findFirstOrThrow({
    where: { ownerId: req.user.id },
  });
  const room = await prisma.room.create({
    data: { number, hotelId: hotel.id },
  });
  res.json({ room });
});

/**
 * 批量导入房间
 */
router.post("/batch", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });
  const rooms: { number: string }[] = req.body.rooms;
  const hotel = await prisma.hotel.findFirstOrThrow({
    where: { ownerId: req.user.id },
  });
  const created = await prisma.room.createMany({
    data: rooms.map((r) => ({ number: r.number, hotelId: hotel.id })),
    skipDuplicates: true,
  });
  res.json({ count: created.count });
});

export default router;

