import express from "express";
import cors from "cors";
import connectDB from "./config/dbConnect.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
import userRoute from "./routes/userRoute.js";

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://ajayprajapatiportfolio.netlify.app",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio API is running 🚀",
  });
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// database connection
connectDB();
app.use("/contact", userRoute);

export default app;
