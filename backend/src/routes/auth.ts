import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../utils/prisma.js";

const router = Router();

/**
 * 注册（自动赠送 30 天免费试用，创建用户 & 默认酒店）
 */
router.post("/register", async (req, res) => {
  const { email, password, language = "en" } = req.body;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(400).json({ error: "Email already used" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, passwordHash, language, role: "ADMIN" },
  });

  // 自动创建主酒店（后续可在 UI 中编辑）
  await prisma.hotel.create({
    data: { name: `${email}'s Hotel`, ownerId: user.id },
  });

  const token = jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: "30d" }
  );

  res.json({
    token,
    user: { id: user.id, email: user.email, role: user.role },
  });
});

/**
 * 登录
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: "30d" }
  );
  res.json({
    token,
    user: { id: user.id, email: user.email, role: user.role },
  });
});

export default router;

