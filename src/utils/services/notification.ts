import admin from "firebase-admin";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";


const serviceAccount = JSON.parse(readFileSync(resolve("./src/config/social-app-df82f-firebase-adminsdk-fbsvc-313730a9c5.json"), "utf-8"));

const firebaseapp = admin.apps.length > 0 ? admin.app() : admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

export default firebaseapp;