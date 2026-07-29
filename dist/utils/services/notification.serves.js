"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const notification_1 = __importDefault(require("./notification"));
class NotificationService {
    async sendnotification({ token, data }) {
        const message = {
            token,
            data,
        };
        return await notification_1.default.messaging().send(message);
    }
    async sendnotifications({ tokens, data }) {
        const message = {
            tokens,
            data,
        };
        return await Promise.allSettled(tokens.map((token) => {
            return this.sendnotification({ token, data });
        }));
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
