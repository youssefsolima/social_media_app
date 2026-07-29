import { HydratedDocument, model, Schema } from "mongoose";
import { genderenum, providerenum, roleenum } from "../../utils/enums/auth.enums";
import { generatehash } from "../../utils/security/hash ";
import { encrypt } from "../../utils/security/encryption";
import { emailEvents } from "../../utils/events/email.event";
import { genereateotp } from "../../utils/generate.otp";


export interface iUser {
    firstname: string;
    lastname: string;
    username?: string;

    email: string;
    confirmEmailotp?: string;
    confirmemailAt?: Date;

    password: string;
    confirmPassword?: string;
    resretpasswordotp?: string;
    resetpasswordat?: Date;

    phone: string;
    address?: string;

    gender: genderenum;
    role: roleenum;
    createdAt: Date;
    updatedAt?: Date;
    changecredentialsAt?: Date;

    provider?: providerenum;
    profilepic?: string;
}

export const userschema = new Schema<iUser>({
    firstname: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 20,
    },
    lastname: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 20,
    },

    email: {
        type: String,
        required: true,
        unique: true
    },
    confirmemailAt: {
        type: Date,
    },
    confirmEmailotp: {
        type: String,
    },

    password: {
        type: String,
        required: function (): boolean {
            return this.provider === providerenum.SYSTEM;
        }
    },

    confirmPassword: {
        type: String,
        required: true
    },

    resetpasswordat: {
        type: Date,
    },
    resretpasswordotp: {
        type: String,
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
    },

    gender: {
        type: String,
        enum: genderenum,
        default: genderenum.MALE
    },
    role: {
        type: String,
        enum: roleenum,
        default: roleenum.USER
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    changecredentialsAt: Date,
    provider: {
        type: String,
        enum: providerenum,
        default: providerenum.SYSTEM
    },
    profilepic: {
        type: String,
        default: "/uploads/profilepic.jpg"
    }

}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })


userschema.virtual("username").set(function (value: string) {
    const [firstname, lastname] = value.split(" ") || [];
    this.set({ firstname, lastname })
}).get(function () {
    return `${this.firstname} ${this.lastname}`;
});

userschema.pre("validate", function () {

    this.email = this.email.toLowerCase().trim();
});

userschema.pre("save", async function (this: huserdocument & { wasNew: boolean }) {
    this.wasNew = this.isNew;
    if (this.isModified('password')) this.password = await generatehash(this.password);
    if (this.isModified('phone')) this.phone = await encrypt(this.phone);
});

userschema.post("save", async function () {
    const that = this as huserdocument & { wasNew: boolean }
    if (that.wasNew) {
        await emailEvents.emit("confirmemail", {
            to: this.email,
            username: this.username,
            otp: genereateotp(),
            confirmemailAt: new Date(),
        });
    }
});


export const UserModel = model<iUser>("User", userschema);
export type huserdocument = HydratedDocument<iUser>;