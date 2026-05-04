import { Request, Response } from "express";
import { registerModel } from "../models/registerUser";
import { ApiError } from "../utills/api.errors";
import { constMessages } from "../utills/constants";
import { authServices } from "../services/authServices";
import { emailServices } from "../services/mail.services";
import { generateOtp } from "../utills/otp.generator";
import codes from "../utills/status.codes";
import bcrypt from "bcrypt";
import config from "../config/envConfig";
import jwt from "jsonwebtoken";
import { notificationServices } from "../services/notificationServices";

// Register User api
const registerUser = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, DOB, gender } = req.body;
    if (!firstName || !lastName || !email || !password || !DOB || !gender) {
      throw ApiError.badRequest(constMessages.missingField);
    }

    const existingUser = await authServices.findByEmail(email);
    if (existingUser) {
      throw ApiError.badRequest(constMessages.userExists);
    }

    const encryptedPassword = await bcrypt.hash(password, config.Rounds);
    const expiry = new Date(Date.now() + 10 * 60 * 1000);
    const otp = generateOtp();
    await emailServices.sendOtpViaEmail(email, otp);
    const register = await authServices.createNewUser(
      firstName,
      lastName,
      email,
      encryptedPassword,
      DOB,
      gender,
      otp,
      expiry,
    );
    return res.status(register.statusCode).json(register);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Verify Otp api
const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      throw ApiError.badRequest(constMessages.missingOtp);
    }
    const existingUser = await authServices.findByEmail(email);
    if (!existingUser) {
      throw ApiError.badRequest(constMessages.userNotExists);
    }

    if (
      existingUser.expiresAt &&
      new Date(existingUser.expiresAt).getTime() > Date.now()
    ) {
      if (existingUser.otp == otp) {
        const updateUser = await authServices.updateUserViaEmail(email);
        res.status(codes.ok).json(updateUser);
      } else {
        throw ApiError.badRequest(constMessages.wrongOtp);
      }
    } else {
      const updateUser = await authServices.updateUserViaEmail(email);
      throw ApiError.badRequest(constMessages.otpExpire);
    }
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Login User api
const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw ApiError.badRequest(constMessages.missingField);
    }
    const existingUser = await authServices.findByEmail(email);
    console.log(existingUser);
    if (!existingUser || existingUser.password == null) {
      throw ApiError.badRequest(constMessages.userNotExists);
    }
    const hashedPassword = existingUser.password;
    const passwordMatch = await bcrypt.compare(
      password,
      hashedPassword?.toString(),
    );
    if (!passwordMatch) {
      throw ApiError.badRequest(constMessages.wrongPassword);
    }
    const userObject = existingUser.toObject();
    delete userObject.password;
    delete userObject.otp;
    const title = "Login Alert";
    const message = "You have successfully logged in to your account.";
    const category = "login";
    const userId = existingUser._id.toString();
    const fcmToken = await notificationServices.getFcmToken(userId);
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
    const token = await jwt.sign(userObject, config.JWT_SECRET_KEY);
    return res.status(codes.ok).json({
      status: constMessages.success,
      message: constMessages.logedIn,
      statusCode: codes.ok,
      data: { token, user: userObject },
    });
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Forget Password api
const forgetPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      throw ApiError.badRequest(constMessages.missingField);
    }
    const existingUser = await authServices.findByEmail(email);
    if (!existingUser) {
      throw ApiError.badRequest(constMessages.userNotExists);
    }
    const otp = generateOtp();
    await emailServices.sendOtpViaEmail(email, otp);
    const updateUser = await authServices.updateUserViaOtp(email, otp);
    return res.status(codes.ok).json(updateUser);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Reset Password api
const resetPassword = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw ApiError.badRequest(constMessages.missingField);
    }
    const existingUser = await authServices.findByEmail(email);
    if (!existingUser) {
      throw ApiError.badRequest(constMessages.userNotExists);
    }
    const hashedPassword = await bcrypt.hash(password, config.Rounds);
    const updatePassword = await authServices.updatePassword(
      email,
      hashedPassword,
    );
    return res.status(codes.ok).json(updatePassword);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Get User Profile api
const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const existingUser = await authServices.findById(userId);
    if (!existingUser) {
      throw ApiError.badRequest(constMessages.userNotExists);
    }
    return res.status(codes.ok).json({
      status: constMessages.success,
      message: constMessages.fetchedSuccessfully,
      statusCode: codes.ok,
      data: existingUser,
    });
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

// Update User Profile api
const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const { firstName, lastName, DOB } = req.body;
    if (!firstName || !lastName || !DOB) {
      throw ApiError.badRequest(constMessages.missingField);
    }
    const existingUser = await authServices.findById(userId);
    if (!existingUser) {
      throw ApiError.badRequest(constMessages.userNotExists);
    }
    const updateUser = await authServices.updateViaId(
      userId,
      firstName,
      lastName,
      DOB,
    );
    return res.status(codes.ok).json(updateUser);
  } catch (error: unknown) {
    const { statusCode, body } = ApiError.handleError(error);
    return res.status(statusCode).json(JSON.parse(body));
  }
};

export const authControllers = {
  registerUser,
  verifyOtp,
  loginUser,
  forgetPassword,
  resetPassword,
  getProfile,
  updateUserProfile,
};
