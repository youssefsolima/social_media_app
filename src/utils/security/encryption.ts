import crypto from "node:crypto";
import { ENC_KEY } from "../../config/config.service";


const IV_LENGTH = 16;
const ENCRYPTION_SECRET_KEY: Buffer = Buffer.from(ENC_KEY, "utf-8");

export const encrypt = async (text: string): Promise<string> => {

    const iv: Buffer = crypto.randomBytes(IV_LENGTH);

    const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_SECRET_KEY, iv);

    let encrypteddata: string = cipher.update(text, "utf-8", "hex");

    encrypteddata += cipher.final("hex");

    return `${iv.toString("hex")}:${encrypteddata}`;
};

export const decrypt = async (encrypteddata: string): Promise<string> => {

    const [ivhex, encryptedtext] = encrypteddata.split(":");
    if (!ivhex || !encryptedtext) throw new Error("Invalid encrypted data");

    const iv: Buffer = Buffer.from(ivhex, "hex");

    const decipher = crypto.createDecipheriv("aes-256-cbc", ENCRYPTION_SECRET_KEY, iv);

    let decrypteddata: string = decipher.update(encryptedtext, "hex", "utf-8");

    return decrypteddata += decipher.final("utf-8");

}; 