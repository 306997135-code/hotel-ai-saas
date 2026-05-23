import { Router } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { prisma } from "../utils/prisma.js";
import QRCode from "qrcode";

const router = Router();
router.use(authMiddleware);

/**
 * 为房间生成二维码（返回 base64 PNG）
 */
router.post("/:roomId", async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated" });

  const { roomId } = req.params;
  const room = await prisma.room.findFirstOrThrow({
    where: { id: roomId },
    include: { hotel: true },
  });

  const targetUrl = `${process.env.FRONTEND_URL || "https://yourdomain.com"}/chat?hotelId=${room.hotelId}&roomId=${room.id}`;
  const dataUrl = await QRCode.toDataURL(targetUrl, { width: 300 });

  const qr = await prisma.qRCode.create({
    data: {
      dataUrl,
      roomId: room.id,
      hotelId: room.hotelId,
    },
  });

  await prisma.room.update({
    where: { id: room.id },
    data: { qrCodeId: qr.id },
  });

  res.json({ qrCode: dataUrl });
});

/**
 * 获取已生成二维码
 */
router.get("/:roomId", async (req: AuthRequest, res) => {
  const { roomId } = req.params;
  const qr = await prisma.qRCode.findFirst({
    where: { roomId },
  });
  if (!qr) return res.status(404).json({ error: "QR code not generated" });
  res.json({ dataUrl: qr.dataUrl, expired: qr.expired });
});

/**
 * 作废二维码
 */
router.delete("/:qrId", async (req: AuthRequest, res) => {
  const { qrId } = req.params;
  await prisma.qRCode.update({
    where: { id: qrId },
    data: { expired: true },
  });
  res.json({ success: true });
});

export default router;
