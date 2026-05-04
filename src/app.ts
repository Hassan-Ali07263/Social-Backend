import express from "express";
import connectDb from "./config/dbConfig";
import cors from "cors"
import { rateLimiter } from "./middlewares/api.ratelimiter";
import authRouter from "./routes/authRoutes";
import { globalErrorHandler } from "./middlewares/errorHandler";
import notifyRouter from "./routes/notifyRoutes";
import postsRouter from "./routes/postsRoutes";
import chatRouter from "./routes/chatRoutes";


const app=express();

app.use(express.json());
app.use(cors())
app.use("/uploads",express.static("uploads"))

app.use(rateLimiter.generalRateLimiter);
console.log("General rate limmiter applied")

app.use("/api/public",rateLimiter.publicApiLimiter);
console.log("Public api's rate limiter applied")

app.use(globalErrorHandler)

connectDb();

app.use("/",authRouter)
app.use("/",notifyRouter)
app.use("/api/posts",postsRouter)
app.use("/api/chat",chatRouter)

export default app;