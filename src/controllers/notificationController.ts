import { Request, Response } from "express";
import { ApiError } from "../utills/api.errors";
import { constMessages } from "../utills/constants";
import { notificationServices } from "../services/notificationServices";
import { authServices } from "../services/authServices";
import codes from "../utills/status.codes";

const saveFcmToken=async(req:Request,res:Response)=>{
    try{
        const {token,userId,deviceInfo}=req.body;
        if(!token || !userId || !deviceInfo){
            throw ApiError.badRequest(constMessages.missingField);
        }
        const existingUser=await authServices.findById(userId);
        if(!existingUser){
            throw ApiError.badRequest(constMessages.userNotExists);
        }
        const saveToken=await notificationServices.saveFcmToken(userId,token,deviceInfo);
        return res.status(codes.ok).json(saveToken);
    }
    catch (error: unknown) {
        const { statusCode, body } = ApiError.handleError(error);
        return res.status(statusCode).json(JSON.parse(body));
      }
}

const sendNotification=async(req:Request,res:Response)=>{
    try{
        const {title,message,token,category,userId}=req.body;
        if(!title || !message || !token || !category || !userId){
            throw ApiError.badRequest(constMessages.missingField);
        }

        const saveNotification=await notificationServices.createNotification({title,message,token,category,userId});
        const send=await notificationServices.sendNotification({title,message,token});
        return res.status(send.statusCode).json(send);
    }
    catch (error: unknown) {
        const { statusCode, body } = ApiError.handleError(error);
        return res.status(statusCode).json(JSON.parse(body));
      }
}



export const notificationController={
    sendNotification,
    saveFcmToken
}