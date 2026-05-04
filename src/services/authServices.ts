import config from "../config/envConfig";
import { registerModel } from "../models/registerUser";
import { constMessages } from "../utills/constants";
import codes from "../utills/status.codes";
import jwt from "jsonwebtoken";

const findByEmail = async (email: string) => {
  return registerModel.findOne({ email });
};

const createNewUser = async (
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  DOB: string,
  gender: string,
  otp: string,
  expiry: Date
) => {
  let newUser = new registerModel({
    firstName,
    lastName,
    email,
    password,
    DOB,
    gender,
    otp,
    expiresAt: expiry
  });
  newUser = await newUser.save();

  const userObject = newUser.toObject();
  delete userObject.password;
  delete userObject.otp;
  console.log(newUser);
  const token=await jwt.sign(userObject, config.JWT_SECRET_KEY);
  return {
    status: constMessages.success,
    message: constMessages.userRegistered,
    statusCode: codes.created,
    data: { token, user:userObject },
  };
};

const updateUserViaEmail = async (email: string) => {
  const updated = await registerModel.updateOne(
    { email },
    { $set: { otp: null, expiresAt: null } },
  );
  return {
    status: constMessages.success,
    message: constMessages.otpVerify,
    statusCode: codes.ok,
  };
};


const updateUserViaOtp = async (email: string, otp: string) => {
  const expiryDate = new Date(Date.now() + 10 * 60 * 1000);
  const updated = await registerModel.updateOne(
    { email },
    { $set: { otp: otp,expiresAt: expiryDate } },
  );
  return {
    status: constMessages.success,
    message: constMessages.otpSend,
    statusCode: codes.ok,
  };
};


const updatePassword=async(email:string, password:string)=>{
  const updated=await registerModel.updateOne(
    {email},
    {$set:{password}}
  );
  return {
    status: constMessages.success,
    message: constMessages.passwordReset,
    statusCode: codes.ok,
  };
}


const findById=async(id:any)=>{
  return registerModel.findById(id).select("-password -otp -expiresAt")
}

const updateViaId=async(id:any,firstName:string, lastName:string, DOB:string)=>{
  const updated=await registerModel.updateOne(
    {_id:id},
    {$set:{firstName, lastName, DOB}}
  )
  console.log(updated)
  return {
    status: constMessages.success,
    message: constMessages.profileUpdated,
    statusCode: codes.ok,
  };
}

export const authServices = {
  findByEmail,
  createNewUser,
  updateUserViaEmail,
  updateUserViaOtp,
  updatePassword,
  findById,
  updateViaId
};
