"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const auth_controller_1 = __importDefault(require("./modules/auth/auth.controller"));
const user_controller_1 = __importDefault(require("./modules/user/user.controller"));
const post_controller_1 = __importDefault(require("./modules/post/post.controller"));
const comments_controller_1 = __importDefault(require("./modules/comments/comments.controller"));
const error_response_1 = require("./utils/response/error.response");
const config_service_1 = require("./config/config.service");
const cors_2 = require("./utils/cors");
const rate_limiter_1 = require("./utils/rate.limter/rate.limiter");
const connection_1 = __importDefault(require("./DB/connection"));
const redis_connection_1 = require("./DB/redis.connection");
const notification_serves_1 = require("./utils/services/notification.serves");
// const limiter: RateLimitRequestHandler = rateLimit({
//     windowMs: 15 * 60 * 1000,
//     limit: 20,
//     message: {
//         StatusCode: 429,
//         message: "too many requests, please try agin later",
//     }
// })
const bootstrap = async () => {
    const app = (0, express_1.default)();
    app.use(express_1.default.json(), (0, cors_1.default)(cors_2.corsOptions), (0, helmet_1.default)(), rate_limiter_1.customratelimiter);
    app.get("/", (req, res, next) => {
        return res.status(200).json({ message: "welcome to Social App" });
    });
    notification_serves_1.notificationService;
    app.post("/send/notification", (req, res) => {
        notification_serves_1.notificationService.sendnotification({
            token: req.body.token,
            data: { title: "", body: "" }
        });
    });
    await (0, connection_1.default)();
    await (0, redis_connection_1.redisconnection)();
    app.use("/auth", auth_controller_1.default);
    app.use("/users", user_controller_1.default);
    app.use("/posts", post_controller_1.default);
    app.use("/comments", comments_controller_1.default);
    app.use(error_response_1.globalerrorhandler);
    app.use("{/*dummy}", (req, res) => {
        throw new error_response_1.notfoundexception("not found handler");
    });
    app.listen(config_service_1.PORT, () => {
        console.log("running");
    });
};
exports.bootstrap = bootstrap;
