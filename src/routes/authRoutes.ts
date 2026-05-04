import Router, { Request, Response } from "express";
import codes from "../utills/status.codes";
import { constMessages } from "../utills/constants";
import { rateLimiter } from "../middlewares/api.ratelimiter";
import { authControllers } from "../controllers/authControllers";
import verifyToken from "../middlewares/jwt.verify";

const authRouter=Router();

authRouter.use("/api/auth",rateLimiter.authLimiter)
console.log("Auth rate limiter applied")



authRouter.get("/api/auth",(req:Request, res:Response)=>{
    res.status(codes.ok).json({message:constMessages.authTest})
})

authRouter.post("/api/auth/register_user",authControllers.registerUser)
authRouter.post("/api/auth/verify_otp",verifyToken,authControllers.verifyOtp)
authRouter.post("/api/auth/login_user",authControllers.loginUser)

authRouter.post("/api/auth/forget_password",verifyToken,authControllers.forgetPassword)
authRouter.put("/api/auth/reset_password",verifyToken,authControllers.resetPassword)

authRouter.get("/api/auth/get_profile/:id",verifyToken,authControllers.getProfile)
authRouter.put("/api/auth/update_user/:id",verifyToken,authControllers.updateUserProfile)

export default authRouter;