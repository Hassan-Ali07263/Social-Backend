import mongoose from "mongoose";

const fcmSchema = new mongoose.Schema({
    userId:{ type: String, required: true },
    token:{type:String, required:true},
    deviceInfo:{type:String, required:true}
});

export const fcmModel=mongoose.model("fcmtokens", fcmSchema);