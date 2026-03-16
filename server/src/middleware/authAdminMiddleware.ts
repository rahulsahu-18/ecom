import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
export interface AdminAuthRequest extends Request {
  adminEmail: string;
}
export const isAdminAuth = (req: Request, res: Response, next: NextFunction) => {
  const { token } = req.cookies;
  try {
    if (!token) {
      return res
        .status(500)
        .json({ message: "token not found", success: false });
    }

    const verifyToken = jwt.verify(token, process.env.JWT_KEY!);

    if (!verifyToken) {
      return res
        .status(500)
        .json({ message: "admin not found", success: false });
    }

    (req as AdminAuthRequest).adminEmail = (verifyToken as any).email;
    next();
  } catch (error) {
    return res
        .status(500)
        .json({ message: "admin Unathorize", success: false });
  }
};
