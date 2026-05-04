import { postModel } from "../models/postsModel"
import { categories, constMessages } from "../utills/constants";
import codes from "../utills/status.codes";
import { notificationServices } from "./notificationServices";

// Create new post api function
const createPost=async(userId:string,description:string,hashTag:string,image:string)=>{
    let created=new postModel({
        userId,
        description,
        hashTag,
        imageUrl:image
    })
    created=await created.save();
    return{
        status:constMessages.success,
        message:constMessages.postCreated,
        statusCode:codes.created,
        data:created
    }
}

// Get post by userId api function
const getPostById=async(userId:string,page:number,limit:number)=>{
    const posts=await postModel.find({userId}).skip((page-1)*limit).limit(limit);
    const totalPosts=await postModel.countDocuments({userId});
    return{
        status:constMessages.success,
        message:constMessages.postsFetched,
        statusCode:codes.ok,
        data:posts,
        pagination:{
            page,
            limit,
            totalPosts,
            totalPages:Math.ceil(totalPosts/limit)
        }
    }
}

// Like or dislike post api function
const likeDislikePost=async(postId:string,userId:string)=>{
    const post=await postModel.findById(postId);
    if(!post){
        return{
            status:constMessages.failed,
            message:constMessages.postNotFound,
            statusCode:codes.notFound
        }
    }
    const isLiked=post.likes.includes(userId);
    if(isLiked){
        const title = constMessages.dislikeNotification;
            const message = constMessages.dislikeMessage;
            const category = categories.disLike;
            const ownerId = post.userId.toString() || "";
            const fcmToken = await notificationServices.getFcmToken(ownerId);
            const saveNotification = await notificationServices.createNotification({
              title,
              message,
              token: fcmToken?.token || "",
              category,
              userId,
            });
            const send = await notificationServices.sendNotification({
              title,
              message,
              token: fcmToken?.token || "",
            });
        post.likes=post.likes.filter((id:string)=>id!==userId);
    }
    else{
        const title = constMessages.likeNotification;
            const message = constMessages.likeMessage;
            const category = categories.like;
            const ownerId = post.userId.toString() || "";
            const fcmToken = await notificationServices.getFcmToken(ownerId);
            const saveNotification = await notificationServices.createNotification({
              title,
              message,
              token: fcmToken?.token || "",
              category,
              userId,
            });
            const send = await notificationServices.sendNotification({
              title,
              message,
              token: fcmToken?.token || "",
            });
        post.likes.push(userId);
    }
    await post.save();
    return{
        status:constMessages.success,
        message:isLiked?constMessages.postDisliked:constMessages.postLiked,
        statusCode:codes.ok,
        data:post
    }
}

// Get post by postId api function
const getPostByPostId=async(postId:string)=>{
    const post=await postModel.findById(postId);
    if(!post){
        return{
            status:constMessages.failed,
            message:constMessages.postNotFound,
            statusCode:codes.notFound
        }
    }
    return{
        status:constMessages.success,
        message:constMessages.postsFetched,
        statusCode:codes.ok,
        data:post
    }
}

// Comment on post api function
const commentPost=async(postId:string,userId:string,comment:string,image:string,name:string)=>{
    const post=await postModel.findById(postId);
    if(!post){
        return{
            status:constMessages.failed,
            message:constMessages.postNotFound,
            statusCode:codes.notFound
        }
    }
    post.comments.push({postId,userId,comment,image,name})
    await post.save();
    const title = constMessages.commentNotification;
    const message = constMessages.commentMessage(name,comment);
    const category = categories.comment;
    const ownerId = post.userId.toString() || "";
    const fcmToken = await notificationServices.getFcmToken(ownerId);
    const saveNotification = await notificationServices.createNotification({
      title,
      message,
      token: fcmToken?.token || "",
      category,
      userId,
    });
    const send = await notificationServices.sendNotification({
      title,
      message,
      token: fcmToken?.token || "",
    });
    return{
        status:constMessages.success,
        message:constMessages.commentAdded,
        statusCode:codes.ok,
        data:post
    }
}
export const postServices={
    createPost,
    getPostById,
    likeDislikePost,
    getPostByPostId,
    commentPost
}