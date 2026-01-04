import express from "express";
import { connectDB } from "./config/db.ts";
import dotenv from "dotenv";

dotenv.config();

// Routes
import authRouter from "./routes/auth.routes.ts";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  connectDB();
  console.log(`SERVER RUNNING ON PORT ${PORT}`);
});
