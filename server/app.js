import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/connectDB.js";
import authRouter from "./routes/auth.js";
import apiRouter from "./routes/apiRoutes.js";
import patientRouter from "./routes/patientAPI.js";
import donorRouter from "./routes/donorAPI.js";
import hospitalRouter from "./routes/hospitalAPI.js";

const app = express();
const PORT = process.env.PORT;
const JWT_SECRET = process.env.JWT_SECRET;

app.use(
  cors({
    origin: ["http://localhost:5173", "https://raktconnect.onrender.com", "http://localhost:5000"],
    credentials: true,
  })
);

app.use(express.json());

// Middleware to inject JWT_SECRET into request for routes that need it
app.use((req, res, next) => {
  req.JWT_SECRET = JWT_SECRET;
  next();
});

app.use("/", authRouter);
app.use("/", apiRouter);
app.use("/", patientRouter);
app.use("/", donorRouter);
app.use("/", hospitalRouter);

app.get("/", (req, res) => {
  res.send("Welcome to PulseMatch API");
});

connectDB()
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting to database :", err);
  });
