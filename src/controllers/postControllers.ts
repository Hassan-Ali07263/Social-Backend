import { Request, Response } from "express";
import { ApiError } from "../utills/api.errors";
import { constMessages } from "../utills/constants";
import { postServices } from "../services/postServices";
import { notificationServices } from "../services/notificationServices";

// Create new post api
const newPost = async (req: Request, res: Response) => {
  try {
    const { userId, description, hashTag } = req.body;
    if (!userId || !description || !hashTag || !req.file) {
      throw ApiError.badRequest(constMessages.missingField);
    }
    const image = req.file.path;

    const protocol =
      (req.headers["x-forwarded-proto"] as string) || req.protocol;
    const host = (req.headers["x-forwarded-host"] as string) || req.get("host");
    const baseUrl = `${protocol}://${host}`;
    const imageUrl = `${baseUrl}/${image}`;
    const createPost = await postServices.createPost(
      userId,
      description,
      hashTag,
      imageUrl,
    );
    return res.status(createPost.statusCode).json(createPost);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Get all posts api
const getPosts = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (!userId) {
      throw ApiError.badRequest(constMessages.misingParams);
    }
    const posts = await postServices.getPostById(userId as string, page, limit);
    return res.status(posts.statusCode).json(posts);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Like or dislike post api
const likeDislikePost = async (req: Request, res: Response) => {
  try {
    const { postId, userId } = req.body;
    if (!postId || !userId) {
      throw ApiError.badRequest(constMessages.misingParams);
    }
    const likeDislike = await postServices.likeDislikePost(postId, userId);
    return res.status(likeDislike.statusCode).json(likeDislike);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Comment on post api
const commentPost = async (req: Request, res: Response) => {
  try {
    const { postId, userId, comment, image, name } = req.body;
    if (!postId || !userId || !comment || !name || !image) {
      throw ApiError.badRequest(constMessages.missingField);
    }

    const isPost = await postServices.getPostByPostId(postId);
    if (isPost.statusCode != 200 || !isPost.data) {
      throw ApiError.notFound(constMessages.postNotFound);
    }
    const commentPost = await postServices.commentPost(
      postId,
      userId,
      comment,
      image,
      name,
    );

    return res.status(commentPost.statusCode).json(commentPost);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

export const postControllers = {
  newPost,
  getPosts,
  likeDislikePost,
  commentPost,
};
