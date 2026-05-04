import mongoose from "mongoose";
import config from "./envConfig";

const connectDb=async()=>{
    try{
        await mongoose.connect(config.DB_URL)
        console.log("Database connected successfully")
    }
    catch(error){
        console.log("Failed to connect with DB")
    }
}
export default connectDb;