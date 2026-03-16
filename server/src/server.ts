import express from "express";
import dotenv from 'dotenv'
import cors from "cors";
import cookieParser from 'cookie-parser';
import { connectDB } from "./config/db.config";
import userRouter from "./routes/userRouter";
import adminRoutes from "./routes/adminRoutes";

const app = express();
dotenv.config();

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173","http://localhost:5174"],
    credentials: true,
  })
);
app.use('/user',userRouter)
app.use('/admin',adminRoutes);
app.get("/", (req, res) => {
  res.json({message:"TS Server running 🚀"});
});
const port = 5000;
app.listen(port,()=>{
    connectDB()
    console.log("app running on port 5000");
})