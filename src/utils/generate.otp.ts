import { customAlphabet } from "nanoid";

export const genereateotp = (): string => {
    const nanoid = customAlphabet("0123456789", 6);
    return nanoid();
}