"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = exports.userschema = void 0;
const mongoose_1 = require("mongoose");
const auth_enums_1 = require("../../utils/enums/auth.enums");
const hash_1 = require("../../utils/security/hash ");
const encryption_1 = require("../../utils/security/encryption");
const email_event_1 = require("../../utils/events/email.event");
const generate_otp_1 = require("../../utils/generate.otp");
exports.userschema = new mongoose_1.Schema({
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
        required: function () {
            return this.provider === auth_enums_1.providerenum.SYSTEM;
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
        enum: auth_enums_1.genderenum,
        default: auth_enums_1.genderenum.MALE
    },
    role: {
        type: String,
        enum: auth_enums_1.roleenum,
        default: auth_enums_1.roleenum.USER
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
        enum: auth_enums_1.providerenum,
        default: auth_enums_1.providerenum.SYSTEM
    },
    profilepic: {
        type: String,
        default: "/uploads/profilepic.jpg"
    }
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
exports.userschema.virtual("username").set(function (value) {
    const [firstname, lastname] = value.split(" ") || [];
    this.set({ firstname, lastname });
}).get(function () {
    return `${this.firstname} ${this.lastname}`;
});
exports.userschema.pre("validate", function () {
    this.email = this.email.toLowerCase().trim();
});
exports.userschema.pre("save", async function () {
    this.wasNew = this.isNew;
    if (this.isModified('password'))
        this.password = await (0, hash_1.generatehash)(this.password);
    if (this.isModified('phone'))
        this.phone = await (0, encryption_1.encrypt)(this.phone);
});
exports.userschema.post("save", async function () {
    const that = this;
    if (that.wasNew) {
        await email_event_1.emailEvents.emit("confirmemail", {
            to: this.email,
            username: this.username,
            otp: (0, generate_otp_1.genereateotp)(),
            confirmemailAt: new Date(),
        });
    }
});
exports.UserModel = (0, mongoose_1.model)("User", exports.userschema);
