import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    message:{type:String, required:true},
    senderId:{type:String, required:true},
    receiverId:{type:String, required:true}
},{timestamps:true})

const chatSchema = new mongoose.Schema({
   senderId:{ type: String,ref:"users", required: true },
    receiverId:{ type: String,ref:"users", required: true },
    messages:{type:[messageSchema], default:[]}
    
});

export const messageModel=mongoose.model("messages", chatSchema);