import { Request, Response, NextFunction } from "express";
import { diff } from "node:util";

type iprequstsdata = {
    count: number;
    starttime: number;
};

const iprequsts: Record<string, iprequstsdata> = {};

const blockedips: Set<string> = new Set();

const unblocktimer: Map<string, NodeJS.Timeout> = new Map();

const RATE_LIMIT = 20;
const WINDOW = 4 * 60 * 1000;

export const customratelimiter = (req: Request, res: Response, next: NextFunction) => {

    const ip = req.ip || "unknown";
    const currenttime = Date.now();

    if (blockedips.has(ip)) {
        return res.status(403).json({ messeage: "bloced ip, try again later" });
    }

    if (!iprequsts[ip]) {
        iprequsts[ip] = {
            count: 1,
            starttime: currenttime
        };
        return next();
    }

    const deff = currenttime - iprequsts[ip].starttime;

    if (deff < WINDOW) {
        iprequsts[ip].count++;

        if (iprequsts[ip].count > RATE_LIMIT) {
            blockedips.add(ip);
        }
        if (!unblocktimer.has(ip)) {
            const timer = setTimeout(() => {
                blockedips.delete(ip);
                unblocktimer.delete(ip);
            }, WINDOW)
            unblocktimer.set(ip, timer)
        }
        return res.status(429).json({ message: "too many requsts, you are blocked for 5 minutes" })
    } else {
        iprequsts[ip] = {
            count: 1,
            starttime: currenttime
        };
    }
    next();
};