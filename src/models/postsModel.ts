import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    userId:{ type: String, default:"null" },
    name:{ type: String, default:"null" },
    comment:{type:String,default:"null"},
    image:{type:String, default:"null"}
},{timestamps:true});

const postSchema = new mongoose.Schema({
    userId:{ type: String, required: true },
    description:{type:String, required:true},
    imageUrl:{type:String, required:true},
    hashTag:{type:String, required:true},
    likes:{type:Array, default:[]},
    comments:{type:[commentSchema], default:[]}
},{timestamps:true});

export const postModel=mongoose.model("posts", postSchema);