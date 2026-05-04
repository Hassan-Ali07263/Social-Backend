import express, { Router } from "express";
import { notificationController } from "../controllers/notificationController";

const notifyRouter=Router();

notifyRouter.post("/api/notifications/send_notification",notificationController.sendNotification)
notifyRouter.post("/api/notifications/save_token",notificationController.saveFcmToken)

export default notifyRouter;