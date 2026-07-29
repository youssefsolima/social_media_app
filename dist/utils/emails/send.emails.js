"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailsubject = exports.sendemail = void 0;
const nodemailer_1 = require("nodemailer");
const config_service_1 = require("../../config/config.service");
const error_response_1 = require("../response/error.response");
const sendemail = async (data) => {
    if (!data.html && !data.attachments && !data.text) {
        throw new error_response_1.badrequestexception("please provide html or attachments or text");
    }
    const transporter = (0, nodemailer_1.createTransport)({
        service: "gmail",
        auth: {
            user: config_service_1.USER_EMAIL,
            pass: config_service_1.USER_PASSWORD,
        }
    });
    const info = await transporter.sendMail({
        ...data,
        from: `social_app <${config_service_1.USER_EMAIL}>`,
    });
    return info;
};
exports.sendemail = sendemail;
exports.emailsubject = {
    confirmemail: "confirm your email",
    resetpassword: "reset your password",
    welcome: "welcome to ",
    contactus: "contactus",
};
