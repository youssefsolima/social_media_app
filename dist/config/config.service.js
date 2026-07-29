"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WHITE_LIST = exports.USER_PASSWORD = exports.USER_EMAIL = exports.CLIENT_ID = exports.REFRESH_EXPIRES = exports.ACCESS_EXPIRES = exports.TOKEN_REFRESH_ADMIN_SECRET_KEY = exports.TOKEN_ACCESS_ADMIN_SECRET_KEY = exports.TOKEN_REFRESH_USER_SECRET_KEY = exports.TOKEN_ACCESS_USER_SECRET_KEY = exports.ENC_KEY = exports.SALT = exports.REDIS_URL = exports.DB_URL = exports.PORT = void 0;
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: path_1.default.resolve("./src/config/.env.dev") });
function getenv(key) {
    const value = process.env[key];
    if (!value)
        throw new Error(`Environment variable ${key} is not defined`);
    return value;
}
exports.PORT = getenv("PORT");
exports.DB_URL = getenv("DB_URL");
exports.REDIS_URL = getenv("REDIS_URL");
exports.SALT = getenv("SALT");
exports.ENC_KEY = getenv("ENC_KEY");
exports.TOKEN_ACCESS_USER_SECRET_KEY = getenv("TOKEN_ACCESS_USER_SECRET_KEY");
exports.TOKEN_REFRESH_USER_SECRET_KEY = getenv("TOKEN_REFRESH_USER_SECRET_KEY");
exports.TOKEN_ACCESS_ADMIN_SECRET_KEY = getenv("TOKEN_ACCESS_ADMIN_SECRET_KEY");
exports.TOKEN_REFRESH_ADMIN_SECRET_KEY = getenv("TOKEN_REFRESH_ADMIN_SECRET_KEY");
exports.ACCESS_EXPIRES = getenv("ACCESS_EXPIRES");
exports.REFRESH_EXPIRES = getenv("REFRESH_EXPIRES");
exports.CLIENT_ID = getenv("CLIENT_ID");
exports.USER_EMAIL = getenv("USER_EMAIL");
exports.USER_PASSWORD = getenv("USER_PASSWORD");
exports.WHITE_LIST = getenv("WHITE_LIST").split(",");
const firebaseConfig = {
    apiKey: "AIzaSyBG9yOXdVGwwAZQgwcj3TL-szhXYz3_sFo",
    authDomain: "social-app-df82f.firebaseapp.com",
    projectId: "social-app-df82f",
    storageBucket: "social-app-df82f.firebasestorage.app",
    messagingSenderId: "207612809933",
    appId: "1:207612809933:web:e255ec7b57b88ae0a50f84",
    measurementId: "G-HC0E4LLS9X"
};
const VALID_KEY = "BCPNImEa1Lw5nQz0PGNU-3TboUJAGK8mEHITLCd2vQkMD7zKYUKIo8dUo2eKx7VqJNzwyW2brAJQ3O9eLg0xGjY";
