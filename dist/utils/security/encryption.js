"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decrypt = exports.encrypt = void 0;
const node_crypto_1 = __importDefault(require("node:crypto"));
const config_service_1 = require("../../config/config.service");
const IV_LENGTH = 16;
const ENCRYPTION_SECRET_KEY = Buffer.from(config_service_1.ENC_KEY, "utf-8");
const encrypt = async (text) => {
    const iv = node_crypto_1.default.randomBytes(IV_LENGTH);
    const cipher = node_crypto_1.default.createCipheriv("aes-256-cbc", ENCRYPTION_SECRET_KEY, iv);
    let encrypteddata = cipher.update(text, "utf-8", "hex");
    encrypteddata += cipher.final("hex");
    return `${iv.toString("hex")}:${encrypteddata}`;
};
exports.encrypt = encrypt;
const decrypt = async (encrypteddata) => {
    const [ivhex, encryptedtext] = encrypteddata.split(":");
    if (!ivhex || !encryptedtext)
        throw new Error("Invalid encrypted data");
    const iv = Buffer.from(ivhex, "hex");
    const decipher = node_crypto_1.default.createDecipheriv("aes-256-cbc", ENCRYPTION_SECRET_KEY, iv);
    let decrypteddata = decipher.update(encryptedtext, "hex", "utf-8");
    return decrypteddata += decipher.final("utf-8");
};
exports.decrypt = decrypt;
