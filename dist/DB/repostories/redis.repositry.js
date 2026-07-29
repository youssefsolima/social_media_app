"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.incr = exports.keys = exports.ttl = exports.expire = exports.del = exports.update = exports.get = exports.set = exports.revoketokenkey = exports.revoketokenkeyprefix = void 0;
const redis_connection_1 = require("../redis.connection");
const revoketokenkeyprefix = ({ userid }) => {
    return `user:revoketoken:${userid}`;
};
exports.revoketokenkeyprefix = revoketokenkeyprefix;
const revoketokenkey = ({ userid, jti }) => {
    return `${(0, exports.revoketokenkeyprefix)({ userid })}:${jti}`; // --> user:revoketoken:userId:jti
};
exports.revoketokenkey = revoketokenkey;
const set = async ({ key, value, ttl = null }) => {
    try {
        const data = typeof value !== "string" ? JSON.stringify(value) : value;
        if (ttl) {
            return await redis_connection_1.redisClient.set(key, data, { expiration: { type: "EX", value: ttl } });
        }
        else {
            return await redis_connection_1.redisClient.set(key, data);
        }
    }
    catch (error) {
        console.log("redis set error", error);
        return null;
    }
};
exports.set = set;
const get = async ({ key }) => {
    try {
        const data = await redis_connection_1.redisClient.get(key);
        return data;
    }
    catch (error) {
        console.log("redis get error", error);
        return null;
    }
};
exports.get = get;
const update = async ({ key, value, ttl = null }) => {
    try {
        const isexists = await redis_connection_1.redisClient.exists(key);
        if (!isexists)
            return false;
        const data = typeof value != "string" ? JSON.stringify(value) : value;
        if (ttl) {
            return await redis_connection_1.redisClient.set(key, data, { expiration: { type: "EX", value: ttl } });
        }
        else {
            return await redis_connection_1.redisClient.set(key, data);
        }
    }
    catch (error) {
        console.log("redis update error", error);
        return false;
    }
};
exports.update = update;
const del = async ({ key }) => {
    try {
        const isexists = await redis_connection_1.redisClient.exists(key);
        if (!isexists)
            return false;
        return await redis_connection_1.redisClient.del(key);
    }
    catch (error) {
        console.log("redis del error", error);
        return false;
    }
};
exports.del = del;
const expire = async ({ key, ttl }) => {
    try {
        const isexists = await redis_connection_1.redisClient.exists(key);
        if (!isexists)
            return false;
        return await redis_connection_1.redisClient.expire(key, ttl);
    }
    catch (error) {
        console.log("redis expire error", error);
        return false;
    }
};
exports.expire = expire;
const ttl = async ({ key }) => {
    try {
        const isexists = await redis_connection_1.redisClient.exists(key);
        if (!isexists)
            return false;
        return await redis_connection_1.redisClient.ttl(key);
    }
    catch (error) {
        console.log("redis ttl error", error);
        return null;
    }
};
exports.ttl = ttl;
const keys = async ({ pattern }) => {
    try {
        return await redis_connection_1.redisClient.keys(pattern);
    }
    catch (error) {
        console.log("rredis keys error", error);
        return null;
    }
};
exports.keys = keys;
const incr = async ({ key }) => {
    try {
        return await redis_connection_1.redisClient.incr(key);
    }
    catch (error) {
        console.log("redis incr error", error);
        return null;
    }
};
exports.incr = incr;
