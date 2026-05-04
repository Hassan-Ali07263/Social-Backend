import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    userId:{ type: String, required: true },
    title:{type:String, required:true},
    message:{type:String, required:true},
    token:{type:String, required:true},
    category:{type:String, required:true}
},{timestamps:true});

export const notificationModel=mongoose.model("notifications", notificationSchema);