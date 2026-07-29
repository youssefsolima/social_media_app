import { createClient } from "redis";
import { REDIS_URL } from "../config/config.service";


export const redisClient = createClient({
    url: REDIS_URL as string
});

export const redisconnection = async () => {
    try {
        await redisClient.connect();
    } catch (error) {
        console.log(error);
    }
};

redisClient.on("connect", () => {
    console.log("Redis connected successfully");
});
