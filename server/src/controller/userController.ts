import jwt from "jsonwebtoken";
import { IUserBodyType } from "../types";
import type { Request, Response } from "express";
import userModel from "../models/user.model";
import bcrypt from "bcrypt";
import { AuthRequest } from "../middleware/authMiddleWare";
export const register = async (req: Request, res: Response) => {
  const { email, password, name } = req.body as IUserBodyType;

  try {
    if (!email || !password || !name)
      return res
        .status(400)
        .json({ success: false, message: "Missing credentials" });

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with same email!",
      });
    }
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      email,
      password: hashedPassword,
      name,
    });
    console.log(process.env.JWT_KEY);
    const jwtToken = jwt.sign({ _id: user._id }, process.env.JWT_KEY!, {
      expiresIn: "7d",
    });

    res.cookie("token", jwtToken, {
      path: "/",
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
      httpOnly: false,
      sameSite: "lax",
      secure: false,
    });

    return res.status(201).json({
      success: true,
      cart: user.cart,
    });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Error signing up!", success: false });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as IUserBodyType;

  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Missing credentials" });
    }

    const existingUser = await userModel.findOne({ email });

    if (!existingUser) {
      return res
        .status(200)
        .json({ success: false, message: "User not found" });
    }

    const passwordMatched = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!passwordMatched) {
      return res
        .status(200)
        .json({ success: false, message: "you entered Wrong password" });
    }
    const jwtToken = jwt.sign({ _id: existingUser._id }, process.env.JWT_KEY!, {
      expiresIn: "7d",
    });
    res.cookie("token", jwtToken, {
      path: "/",
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    return res.status(200).json({
      success: true,
      cart: existingUser.cart,
    });
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Unexpected error!", success: false, error });
  }
};

export const googleLogin = async (req: Request, res: Response) => {
  try {
    let { name, email } = req.body;
    let user = await userModel.findOne({ email });
    if (!user) {
      user = await userModel.create({ name, email });
    }
    const jwtToken = jwt.sign({ _id: user._id }, process.env.JWT_KEY!, {
      expiresIn: "7d",
    });
    res.cookie("token", jwtToken, {
      path: "/",
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    return res.status(200).json({
      success: true,
      cart: user.cart,
    });
  } catch (error) {
    return res.status(200).json({
      success: false,
    });
  }
};

export const logOut = (req: Request, res: Response) => {};

export const userInfo = async (req: Request, res: Response) => {
  const { userId } = req as AuthRequest;
  try {
    const user = await userModel.findById(userId).select("-password -__v");
    return res
      .status(200)
      .json({ user: user, success: true, message: "user data fetched" });
  } catch (error) {
    return res
      .status(500)
      .json({ user: null, success: false, message: "login again" });
  }
};
