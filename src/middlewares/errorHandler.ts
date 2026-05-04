import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utills/api.errors";
import { constMessages } from "../utills/constants";

export const globalErrorHandler = (err: unknown, req: Request, res: Response,next:NextFunction) => {
  if (typeof err === 'object' && err !== null && 'statusCode' in err) {
    const apiErr = err as ApiError;
    res.status(apiErr.statusCode).json(apiErr.body);
  } else {
    res.status(500).json({
      error: constMessages.internalServerError,
      message: constMessages.somethingWentWrong,
      details: err,
    });
  }
};