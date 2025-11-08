import mongoose from "mongoose";
const SessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
      index: true,
    },
    refreshToken: {
      type: String,
      required: true,
      unique: true,
    },
    expireAt: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

// Tự động xóa khi hết hạn
SessionSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Session", SessionSchema);
