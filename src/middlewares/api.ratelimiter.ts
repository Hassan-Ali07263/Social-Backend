import rateLimit from "express-rate-limit";
import { constMessages } from "../utills/constants";

const generalRateLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100,
	standardHeaders: 'draft-8',
	legacyHeaders: false,
    message:constMessages.tooManyRequests
})

const publicApiLimiter=rateLimit({
    windowMs:60*60*1000,
    limit:100,
    message:constMessages.tooManyRequests2
})

const authLimiter=rateLimit({
    windowMs:60*10*1000,
    limit:100,
    message:constMessages.tooManyLogins
})

export const rateLimiter={
    generalRateLimiter,
    publicApiLimiter,
    authLimiter
}