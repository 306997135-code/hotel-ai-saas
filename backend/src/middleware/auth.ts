import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../utils/prisma.js";

export interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

/**
 * 只把 token 解析放进 `req.user`，不直接阻断。需要权限的路由自行检查。
 */
export async function authMiddleware(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return next();
  }
  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      sub: string;
      role: string;
    };
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
    });
    if (user) {
      req.user = { id: user.id, role: user.role };
    }
  } catch (e) {
    // ignore, treat as unauthenticated
  }
  next();
}
