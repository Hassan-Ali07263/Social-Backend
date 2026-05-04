import { Request, Response } from "express";
import { ApiError } from "../utills/api.errors";
import { constMessages } from "../utills/constants";
import { chatServices } from "../services/chatServices";
import { authServices } from "../services/authServices";

// Send message api
const sendMessage=async(req:Request,res:Response)=>{
    try{
        const {senderId,receiverId,message}=req.body;
        if(!senderId || !receiverId || !message){
            throw ApiError.badRequest(constMessages.missingField);
        }
        const existingSenderUser=await authServices.findById(senderId);
        const existingReceiverUser=await authServices.findById(receiverId);
        if(!existingSenderUser || !existingReceiverUser){
            throw ApiError.notFound(constMessages.NoUserWithId);
        }
        const saveMessage=await chatServices.saveMessage(senderId,receiverId,message);
        return res.status(saveMessage.statusCode).json(saveMessage);
    }
    catch (error: unknown) {
        const { statusCode, body } = ApiError.handleError(error);
        return res.status(statusCode).json(JSON.parse(body));
      }
}

// Get messages api
const getMessages=async(req:Request,res:Response)=>{
    try{
        const {senderId,receiverId}=req.params;
        if(!senderId || !receiverId){
            throw ApiError.badRequest(constMessages.misingParams);
        }
        const messages=await chatServices.getMessages(senderId as string,receiverId as string);
        return res.status(messages.statusCode).json(messages);
    }
    catch (error: unknown) {
        const { statusCode, body } = ApiError.handleError(error);
        return res.status(statusCode).json(JSON.parse(body));
      }
}

const clearChat=async(req:Request,res:Response)=>{
    try{
        const {senderId,receiverId}=req.params;
        if(!senderId || !receiverId){
            throw ApiError.badRequest(constMessages.misingParams);
        }
        const messages=await chatServices.getMessages(senderId as string,receiverId as string);
        if(messages.data.length===0){
            throw ApiError.badRequest(constMessages.noMessages);
        }
        const clear=await chatServices.clearChat(senderId as string,receiverId as string);
        return res.status(clear.statusCode).json(clear);
    }
    catch (error: unknown) {
        const { statusCode, body } = ApiError.handleError(error);
        return res.status(statusCode).json(JSON.parse(body));
      }
}

const deleteUser=async(req:Request,res:Response)=>{
    try{
        const {senderId,receiverId}=req.params;
        if(!senderId || !receiverId){
            throw ApiError.badRequest(constMessages.misingParams);
        }
        const existingUser=await chatServices.findUser(senderId as string,receiverId as string);
        if(!existingUser){
            throw ApiError.notFound(constMessages.NoUserWithId);
        }
        const deleteUser=await chatServices.deleteUser(senderId as string,receiverId as string);
        return res.status(deleteUser.statusCode).json(deleteUser);
    }
    catch (error: unknown) {
        const { statusCode, body } = ApiError.handleError(error);
        return res.status(statusCode).json(JSON.parse(body));
      }
}

export const chatControllers={
    sendMessage,
    getMessages,
    clearChat,
    deleteUser
}