import { EventEmitter } from "node:events";
import Mail from "nodemailer/lib/mailer";
import { otpTemplate } from "../emails/email.template";
import { sendemail } from "../emails/send.emails";


export const emailEvents = new EventEmitter();

interface IEmail extends Mail.Options {
    otp: string;
    username: string;
}

emailEvents.on("confirmemail", async (data: IEmail) => {
    try {
        data.subject = "confirm your Email!";
        data.html = otpTemplate(data.otp, data.username, data.subject);
        await sendemail(data);
    } catch (error) {
        console.error("Error sending confirm email:", error);
    }
});

