import nodemailer, { Transporter, createTransport } from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import { USER_EMAIL, USER_PASSWORD } from "../../config/config.service";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { badrequestexception } from "../response/error.response";

export const sendemail = async (data: Mail.Options): Promise<any> => {

    if (!data.html && !data.attachments && !data.text) {
        throw new badrequestexception("please provide html or attachments or text");
    }
    const transporter: Transporter<SMTPTransport.SentMessageInfo, SMTPTransport.Options> = createTransport({
        service: "gmail",
        auth: {
            user: USER_EMAIL,
            pass: USER_PASSWORD,
        }
    })

    const info = await transporter.sendMail({
        ...data,
        from: `social_app <${USER_EMAIL}>`,
    })
    return info;

};

export const emailsubject = {
    confirmemail: "confirm your email",
    resetpassword: "reset your password",
    welcome: "welcome to ",
    contactus: "contactus",
};