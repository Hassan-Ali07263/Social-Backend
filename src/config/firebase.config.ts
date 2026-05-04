import admin from "firebase-admin";
const serviceAccount = require("../../final-test-da76d-firebase-adminsdk-fbsvc-7ef8e8bc17.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: serviceAccount.project_id,
  });
}

console.log("Firebase Admin projectId:", admin.app().options.projectId);

export default admin;
