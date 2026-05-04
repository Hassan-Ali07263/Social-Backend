import { messageModel } from "../models/chatModel";
import { constMessages } from "../utills/constants";
import codes from "../utills/status.codes";

// Save a message between sender and receiver
const saveMessage = async (
  senderId: string,
  receiverId: string,
  message: string,
) => {
  const users = [senderId, receiverId].sort();

  let chat = await messageModel.findOne({
    senderId: users[0],
    receiverId: users[1],
  });
  if (!chat) {
    chat = new messageModel({ senderId, receiverId, messages: [] });
  }
  chat.messages.push({ senderId, receiverId, message });
  await chat.save();
  return {
    status: constMessages.success,
    message: constMessages.messageSent,
    statusCode: codes.created,
    data: chat.messages,
  };
};

// Get messages between sender and receiver
const getMessages = async (senderId: string, receiverId: string) => {
    const users = [senderId, receiverId].sort();
    const chat = await messageModel.findOne({
      senderId: users[0],
      receiverId: users[1],
    });
    if (!chat) {
        return{
            status: constMessages.success,
            message: constMessages.noMessages,
            statusCode: codes.ok,
            data: []
        }
    }
    return {
      status: constMessages.success,
      message: constMessages.chatFetched,
      statusCode: codes.ok,
      data: chat.messages,
    };
}

// Clear chat between sender and receiver
const clearChat = async (senderId: string, receiverId: string) => {
    const chat = await messageModel.findOne({
    $or: [
      { senderId, receiverId },
      { senderId: receiverId, receiverId: senderId }
    ]
  });
    if (!chat) {
        return{
            status: constMessages.success,
            message: constMessages.noMessages,
            statusCode: codes.ok,
            data: []
        }
    }
    chat.set("messages", []);
    await chat.save();
    return {
      status: constMessages.success,
      message: constMessages.chatCleared,
      statusCode: codes.ok,
      data: []
    };
}

// Find user by senderId and receiverId
const findUser=async(senderId:string,receiverId:string)=>{
    const users = [senderId, receiverId].sort();
    const chat = await messageModel.findOne({
    $or: [
      { senderId, receiverId },
      { senderId: receiverId, receiverId: senderId }
    ]
  });
    return chat;
}

const deleteUser=async(senderId:string,receiverId:string)=>{
    const users = [senderId, receiverId].sort();
    const chat = await messageModel.findOneAndDelete({
    $or: [
      { senderId, receiverId },
      { senderId: receiverId, receiverId: senderId }
    ]
  });
    return {
        status: constMessages.success,
        message: constMessages.userDeleted,
        statusCode: codes.ok,
        data: chat
    }
}

export const chatServices = {
  saveMessage,
  getMessages,
  clearChat,
  findUser,
  deleteUser
};
