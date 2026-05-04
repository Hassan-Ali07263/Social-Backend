import express, { Router } from "express";
import { chatControllers } from "../controllers/chatControllers";

const chatRouter=Router();

chatRouter.post("/send_message",chatControllers.sendMessage)
chatRouter.get("/get_messages/:senderId/:receiverId",chatControllers.getMessages)
chatRouter.delete("/clear_chat/:senderId/:receiverId",chatControllers.clearChat)
chatRouter.delete("/delete_user/:senderId/:receiverId",chatControllers.deleteUser)

export default chatRouter;
