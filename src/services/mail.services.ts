import nodemailer from "nodemailer";
import config from "../config/envConfig";
import { ApiError } from "../utills/api.errors";
import { constMessages } from "../utills/constants";

const transport=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:config.EMAIL,
        pass:config.PASS
    }
})


const sendOtpViaEmail=async(email:string,otp:string)=>{
    try{
        await transport.sendMail({
            from:config.EMAIL,
            to:email,
            subject:"Your otp code",
            html:`<p>Your OTP code is: <b>${otp}</b></p><p>This code will expire in 10 minutes.</p>`
        })
    }
    catch(error:unknown){
        const {statusCode,body}=ApiError.handleError(error);
        throw new Error(constMessages.emailNotSent);
    }
}

export const emailServices={
    sendOtpViaEmail
}