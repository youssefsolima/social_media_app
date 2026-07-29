import { hash, compare } from "bcrypt";
import { SALT } from "../../config/config.service";

export const generatehash = async (plantext: string, salt: number = Number(SALT)): Promise<string> => {
    return await hash(plantext, salt);
}

export const comparehash = async (plantext: string, hash: string): Promise<boolean> => {
    return await compare(plantext, hash);
}