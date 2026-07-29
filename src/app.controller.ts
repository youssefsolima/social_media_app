import express, { NextFunction, Request, Response } from "express";
import { Express } from "express";
import cors from "cors"
import helmet from "helmet";
import authRouter from "./modules/auth/auth.controller";
import userRouter from "./modules/user/user.controller";
import postRouter from "./modules/post/post.controller";
import commentRouter from "./modules/comments/comments.controller";
import { globalerrorhandler, notfoundexception } from "./utils/response/error.response";
import { PORT } from "./config/config.service";
import { corsOptions } from "./utils/cors";
import { customratelimiter } from "./utils/rate.limter/rate.limiter";
import dbconnection from "./DB/connection";
import { redisconnection } from "./DB/redis.connection";
import { notificationService, NotificationService } from "./utils/services/notification.serves";


// const limiter: RateLimitRequestHandler = rateLimit({
//     windowMs: 15 * 60 * 1000,
//     limit: 20,
//     message: {
//         StatusCode: 429,
//         message: "too many requests, please try agin later",
//     }
// })

export const bootstrap = async () => {
    const app: Express = express();
    app.use(express.json(), cors(corsOptions), helmet(), customratelimiter)

    app.get("/", (req: Request, res: Response, next: NextFunction): Response => {
        return res.status(200).json({ message: "welcome to Social App" })
    });
    notificationService;
    app.post("/send/notification", (req: Request, res: Response) => {
        notificationService.sendnotification({
            token: req.body.token,
            data: { title: "", body: "" }
        })
    })

    await dbconnection();
    await redisconnection();
    app.use("/auth", authRouter);
    app.use("/users", userRouter);
    app.use("/posts", postRouter);
    app.use("/comments", commentRouter);

    app.use(globalerrorhandler);

    app.use("{/*dummy}", (req: Request, res: Response): Response => {
        throw new notfoundexception("not found handler");
    })

    app.listen(PORT, () => {
        console.log("running");
    });
};