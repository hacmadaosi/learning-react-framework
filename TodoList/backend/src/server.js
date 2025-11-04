import express from "express";
import "dotenv/config";
import cors from "cors";
import path from "path";

import taskRoute from "./routes/taskRouters.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT ?? 5001;
const __dirname = path.resolve();

const app = express();

if (process.env.NODE_ENV !== "production") app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRoute);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server đang lắng nghe trên cổng ${PORT}`);
  });
});
