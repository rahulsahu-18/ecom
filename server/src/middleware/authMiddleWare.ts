import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
export interface AuthRequest extends Request {
  userId: string;
}
export const isAuth = (req: Request, res: Response, next: NextFunction) => {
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
        .json({ message: "user not found", success: false });
    }

    (req as AuthRequest).userId = (verifyToken as any)._id;
    next();
  } catch (error) {
    return res
        .status(500)
        .json({ message: "you are Unathorize", success: false });
  }
};
