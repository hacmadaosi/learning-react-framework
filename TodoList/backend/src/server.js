import express from "express";
import "dotenv/config";
import cors from "cors";

import taskRoute from "./routes/taskRouters.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT ?? 5001;
const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/tasks", taskRoute);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server đang lắng nghe trên cổng ${PORT}`);
  });
});
