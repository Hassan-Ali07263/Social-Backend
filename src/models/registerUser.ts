import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String },
  DOB: { type: String, required: true },
  gender: { type: String, required: true },
  otp: { type: String, default: null }, 
  expiresAt: { type: Date, default: null},
},{timestamps:true});

export const registerModel = mongoose.model("users", registerSchema);
