"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEvents = void 0;
const node_events_1 = require("node:events");
const email_template_1 = require("../emails/email.template");
const send_emails_1 = require("../emails/send.emails");
exports.emailEvents = new node_events_1.EventEmitter();
exports.emailEvents.on("confirmemail", async (data) => {
    try {
        data.subject = "confirm your Email!";
        data.html = (0, email_template_1.otpTemplate)(data.otp, data.username, data.subject);
        await (0, send_emails_1.sendemail)(data);
    }
    catch (error) {
        console.error("Error sending confirm email:", error);
    }
});
