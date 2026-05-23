import { Router } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { prisma } from "../utils/prisma.js";

const router = Router();
router.use(authMiddleware);

/**
 * 获取当前登录用户所属酒店信息（包含房间、订阅等）
 */
router.get("/me", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });

  const hotel = await prisma.hotel.findFirst({
    where: { ownerId: req.user.id },
    include: { rooms: true, subscription: true },
  });
  res.json({ hotel });
});

/**
 * 更新酒店信息（仅 ADMIN）
 */
router.put("/", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });
  if (req.user.role !== "ADMIN")
    return res.status(403).json({ error: "Forbidden" });

  const { name, domain } = req.body;
  const hotel = await prisma.hotel.update({
    where: { ownerId: req.user.id },
    data: { name, domain },
  });
  res.json({ hotel });
});

/**
 * 订阅套餐
 * body: { plan: "A" | "B", modelMode: "LLAMA" | "OPENAI", months: number }
 */
router.post("/subscribe", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });

  const { plan, modelMode, months } = req.body;
  const hotel = await prisma.hotel.findFirstOrThrow({
    where: { ownerId: req.user.id },
  });

  const now = new Date();
  const end = new Date(now);
  end.setMonth(end.getMonth() + months);

  const subscription = await prisma.subscription.upsert({
    where: { hotelId: hotel.id },
    update: { plan, modelMode, startDate: now, endDate: end },
    create: {
      hotelId: hotel.id,
      plan,
      modelMode,
      startDate: now,
      endDate: end,
    },
  });

  res.json({ subscription });
});

export default router;
