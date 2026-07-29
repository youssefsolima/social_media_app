import { redisClient } from "../redis.connection";


export const revoketokenkeyprefix = ({ userid }: { userid: string | number }) => {
    return `user:revoketoken:${userid}`;
};

export const revoketokenkey = ({ userid, jti }: { userid: string | number, jti: string | number }) => {
    return `${revoketokenkeyprefix({ userid })}:${jti}`; // --> user:revoketoken:userId:jti
};

export const set = async ({ key, value, ttl = null }: { key: string, value: any, ttl?: number | null }): Promise<string | null> => {
    try {
        const data = typeof value !== "string" ? JSON.stringify(value) : value
        if (ttl) {
            return await redisClient.set(key, data, { expiration: { type: "EX", value: ttl } });
        } else {
            return await redisClient.set(key, data);
        }
    } catch (error) {
        console.log("redis set error", error);
        return null;
    }
};

export const get = async ({ key }: { key: string }): Promise<string | null> => {
    try {
        const data = await redisClient.get(key);
        return data;
    } catch (error) {
        console.log("redis get error", error);
        return null;
    }
};

export const update = async ({ key, value, ttl = null }: { key: string, value: any, ttl?: number | null }): Promise<boolean | string | null> => {
    try {
        const isexists = await redisClient.exists(key);
        if (!isexists) return false;
        const data = typeof value != "string" ? JSON.stringify(value) : value
        if (ttl) {
            return await redisClient.set(key, data, { expiration: { type: "EX", value: ttl } });
        } else {
            return await redisClient.set(key, data);
        }
    } catch (error) {
        console.log("redis update error", error);
        return false;
    }
};

export const del = async ({ key }: { key: string }): Promise<boolean | null | string | number> => {
    try {
        const isexists = await redisClient.exists(key);
        if (!isexists) return false;
        return await redisClient.del(key);
    } catch (error) {
        console.log("redis del error", error);
        return false;
    }
};

export const expire = async ({ key, ttl }: { key: string, ttl: number }): Promise<boolean | string | null | number> => {
    try {
        const isexists = await redisClient.exists(key);
        if (!isexists) return false;
        return await redisClient.expire(key, ttl);
    } catch (error) {
        console.log("redis expire error", error);
        return false;
    }
};

export const ttl = async ({ key }: { key: string }): Promise<boolean | string | null | number> => {
    try {
        const isexists = await redisClient.exists(key);
        if (!isexists) return false;
        return await redisClient.ttl(key);
    } catch (error) {
        console.log("redis ttl error", error);
        return null;
    }
};

export const keys = async ({ pattern }: { pattern: string }): Promise<string[] | null> => {
    try {
        return await redisClient.keys(pattern);
    } catch (error) {
        console.log("rredis keys error", error);
        return null;
    }
};

export const incr = async ({ key }: { key: string }): Promise<boolean | string | null | number> => {
    try {
        return await redisClient.incr(key);
    } catch (error) {
        console.log("redis incr error", error);
        return null;
    }
};

