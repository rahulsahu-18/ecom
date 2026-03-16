import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AdminAuthRequest } from "../middleware/authAdminMiddleware";

export const adminLogin = (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ message: "missing creadiancial", success: false });
    }

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.json({ message: "invalid cradiancial", success: false });
    }

    const token = jwt.sign({ email }, process.env.JWT_KEY!, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      path: "/",
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
      httpOnly: false,
      sameSite: "lax",
      secure: false,
    });

    return res.status(201).json({
      success: true,
      message: "login successful",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "something went worng",
    });
  }
};

export const adminInfo = (req: Request, res: Response) => {
    const {adminEmail} = req as AdminAuthRequest;
  try {
    if(adminEmail !== process.env.ADMIN_EMAIL)
    {
        return res.json({success:false,message:"unexpected Error"})
    }

    res.json({adminData: { adminEmail, role: "admin" },
      success: true,
      message: "admin data fetched",})
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "something went worng",
    });
  }
    
}