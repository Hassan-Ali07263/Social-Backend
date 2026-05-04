import { NextFunction, Request,Response } from "express";
import jwt from "jsonwebtoken";
import codes from "../utills/status.codes";
import config from "../config/envConfig";
import { constMessages } from "../utills/constants";

const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(codes.unauthorized).json({ message: constMessages.tokenMissing });
    }
    const token = authHeader.split(" ")[1];
    jwt.verify(token, config.JWT_SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(codes.unauthorized).json({ message: constMessages.invalidToken });
        }
        else{
            next();
        }
    });
}

export default verifyToken;