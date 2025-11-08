import bcrypt from "bcrypt";
import User from "../models/User.js";
import Session from "../models/Session.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const ACCESS_TOKEN_TTL = "30m";
const REFRESH_TOKEN_TTL = 14 * 24 * 60 * 60 * 1000;

export const signUp = async (req, res) => {
  try {
    const { userName, password, email, firstName, lastName } = req.body;
    if (!userName || !password || !email || !firstName || !lastName) {
      return res
        .status(400)
        .json({ message: "Thông tin đăng ký không đầy đủ." });
    }

    //   Kiểm tra user có tồn tại chưa
    const duplicate = await User.findOne({ userName });
    if (duplicate) {
      return res.status(400).json({ message: "Tên người dùng đã tồn tại." });
    }
    //   Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //   Tạo user mới
    await User.create({
      userName,
      hashedPassword,
      email,
      displayName: `${firstName} ${lastName}`,
    });

    return res.sendStatus(204);
  } catch (error) {
    console.error("Lỗi khi gọi signUp - ", error);
    return res.status(500).json({ message: "Lỗi hệ thống." });
  }
};

export const signIn = async (req, res) => {
  try {
    //   Lấy thông tin đăng nhập
    const { userName, password } = req.body;
    if (!userName || !password) {
      return res
        .status(400)
        .json({ message: "Thông tin đăng nhập không đầy đủ." });
    }

    // lấy hashedPassword trong db để kiểm tra
    const user = await User.findOne({ userName });

    if (!user) {
      return res
        .status(401)
        .json({ message: "Thông tin đăng nhập không chính xác." });
    }
    const passwordCorrect = await bcrypt.compare(password, user.hashedPassword);

    if (!passwordCorrect) {
      return res
        .status(401)
        .json({ message: "Thông tin đăng nhập không chính xác." });
    }

    //   Tạo accessToken với JWT sau khi đã xác thực thông tin đăng nhập
    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ASSCESS_TOKEN_SECRET,
      { expiresIn: ACCESS_TOKEN_TTL }
    );
    //   Tạo refresh Token
    const refreshToken = crypto.randomBytes(64).toString("hex");

    //   Tạo session mới để lưu refresh token
    await Session.create({
      userId: user._id,
      refreshToken,
      expireAt: new Date(Date.now() + REFRESH_TOKEN_TTL),
    });

    //   Trả refresh token về cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: REFRESH_TOKEN_TTL,
    });

    //   Trả access tokem về trong res
    return res.status(200).json({
      message: `User ${user.displayName} đã logged in!`,
      accessToken: accessToken,
    });
  } catch (error) {
    console.error("Lỗi khi gọi signIn - ", error);
    return res.status(500).json({ message: "Lỗi hệ thống." });
  }
};

export const signOut = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;
    if (token) {
      // Xóa refresh token trong session
      await Session.deleteOne({ refreshToken: token });
      // Xóa cookie
      res.clearCookie("refreshToken");
    }
    return res.sendStatus(204);
  } catch (error) {
    console.error("Lỗi khi gọi signOut - ", error);
    return res.status(500).json({ message: "Lỗi hệ thống." });
  }
};

export const refreshToken = async (req, res) => {
  try {
    //Lấy refresh token từ cookie
    const token = req.cookies?.refreshToken;

    if (!token)
      return res.status(401).json({ message: "Token không tồn tại." });

    // Xác thực token
    const session = await Session.findOne({ refreshToken: token });
    if (!session)
      return res
        .status(403)
        .json({ message: "Token khônh hợp lệ hoặc đã hết hạn." });

    //kiểm tra hết hạn chưa
    if (session.expireAt < new Date()) {
      return res.status(403).json({ message: "Token đã hết hạn." });
    }

    // tạo access token mới
    const accessToken = jwt.sign(
      { userId: session.userId },
      process.env.ASSCESS_TOKEN_SECRET,
      {
        expiresIn: ACCESS_TOKEN_TTL,
      }
    );

    return res.status(200).json({ accessToken });
  } catch (error) {
    console.error("Lỗi khi gọi refreshToken - ", error);
    return res.status(500).json({ message: "Lỗi hệ thống." });
  }
};
