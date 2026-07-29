import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve("./src/config/.env.dev") });

function getenv(key: string): string {
    const value = process.env[key];
    if (!value) throw new Error(`Environment variable ${key} is not defined`);
    return value;
}

export const PORT = getenv("PORT");
export const DB_URL = getenv("DB_URL");
export const REDIS_URL = getenv("REDIS_URL");
export const SALT = getenv("SALT");
export const ENC_KEY = getenv("ENC_KEY");
export const TOKEN_ACCESS_USER_SECRET_KEY = getenv("TOKEN_ACCESS_USER_SECRET_KEY");
export const TOKEN_REFRESH_USER_SECRET_KEY = getenv("TOKEN_REFRESH_USER_SECRET_KEY");
export const TOKEN_ACCESS_ADMIN_SECRET_KEY = getenv("TOKEN_ACCESS_ADMIN_SECRET_KEY");
export const TOKEN_REFRESH_ADMIN_SECRET_KEY = getenv("TOKEN_REFRESH_ADMIN_SECRET_KEY");
export const ACCESS_EXPIRES = getenv("ACCESS_EXPIRES");
export const REFRESH_EXPIRES = getenv("REFRESH_EXPIRES");
export const CLIENT_ID = getenv("CLIENT_ID");
export const USER_EMAIL = getenv("USER_EMAIL");
export const USER_PASSWORD = getenv("USER_PASSWORD");
export const WHITE_LIST = getenv("WHITE_LIST").split(",");
const firebaseConfig = {
  apiKey: "AIzaSyBG9yOXdVGwwAZQgwcj3TL-szhXYz3_sFo",
  authDomain: "social-app-df82f.firebaseapp.com",
  projectId: "social-app-df82f",
  storageBucket: "social-app-df82f.firebasestorage.app",
  messagingSenderId: "207612809933",
  appId: "1:207612809933:web:e255ec7b57b88ae0a50f84",
  measurementId: "G-HC0E4LLS9X"
};
const VALID_KEY ="BCPNImEa1Lw5nQz0PGNU-3TboUJAGK8mEHITLCd2vQkMD7zKYUKIo8dUo2eKx7VqJNzwyW2brAJQ3O9eLg0xGjY";