import express, { Router } from "express";
import uploadImage from "../middlewares/uploadImage";
import { postControllers } from "../controllers/postControllers";

const postsRouter=Router();

postsRouter.post("/create_post",uploadImage,postControllers.newPost);
postsRouter.get("/get_posts/:id",postControllers.getPosts)
postsRouter.post("/like_Dislike_post",postControllers.likeDislikePost)
postsRouter.post("/post_comment",postControllers.commentPost)

export default postsRouter;