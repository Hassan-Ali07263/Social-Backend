import admin from "../config/firebase.config";
import { fcmModel } from "../models/fcmModel";
import { notificationModel } from "../models/notificationModel";
import { constMessages } from "../utills/constants";
import codes from "../utills/status.codes";

export const createNotification=async(data:any)=>{
    const {title,message,token,category,userId}=data;

    let saveNotification=new notificationModel({
        title,
        message,
        token,
        category,
        userId
    });
    saveNotification=await saveNotification.save();
    return{
        status:constMessages.success,
        message:constMessages.notificationSaved,
        data:saveNotification
    }
}


const sendNotification=async(data:any)=>{
    const {title,message,token}=data;
    const payload={
        topic:"token",
        // token,
        notification:{
            title,
            body:message
        }
    }
    const notify=await admin.messaging().send(payload);   
    return{
        status:constMessages.success,
        message:constMessages.notificationSent,
        statusCode:codes.ok,
        data:notify
    }
}

const saveFcmToken=async(userId:string,token:string,deviceInfo:string)=>{
    const existingToken=await fcmModel.findOne({userId});
    if(!existingToken){
        let newToken=new fcmModel({userId,token,deviceInfo});
        newToken=await newToken.save();
        return{
            status:constMessages.success,
            message:constMessages.tokenSaved,
            data:newToken
        }
    }
    else{
        const updated=await fcmModel.updateOne({userId},{$set:{token,deviceInfo}});
        return{
            status:constMessages.success,
            message:constMessages.tokenSaved,
            data:updated
        }
    }
}


const getFcmToken=async(userId:string)=>{
    const tokenData=await fcmModel.findOne({userId});
    if(!tokenData){
        return null;
    }
    return tokenData;
}

export const notificationServices={
    createNotification,
    sendNotification,
    saveFcmToken,
    getFcmToken
}