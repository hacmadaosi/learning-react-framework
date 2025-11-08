import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protectedRoute = (req, res, next) => {
  try {
    //   lấy toekn từ header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Không tìm thấy access token." });
    }

    jwt.verify(
      token,
      process.env.ASSCESS_TOKEN_SECRET,
      async (err, decodedUser) => {
        if (err) {
          console.error(err);
          return res
            .status(403)
            .json({ message: "Access token hết hạn hoặc không hợp lệ." });
        }
        const user = await User.findById(decodedUser.userId).select(
          "-hashedPassword"
        );
        if (!user) {
          return res.status(404).json({ message: "Người dùng không tồn tại." });
        }
        req.user = user;
        next();
      }
    );

    //  Xác nhận token
    // tìm user
    // trả user về trong trong req
  } catch (error) {
    console.error("Lỗi khi xác minh JWT trong authMiddleware - ", error);
    return res.status(500).json({ message: "Lỗi hệ thống." });
  }
};
