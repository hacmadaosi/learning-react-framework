import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION_STRING);
    console.log("Đã kết nối thành công đến cơ sở dữ liệu.");
  } catch (error) {
    console.error("Lỗi khi kết nối CSDL: ", error);
    process.exit(1);
  }
};
