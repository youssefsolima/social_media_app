"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logoutschema = exports.confirmEmailschema = exports.loginschema = exports.signupschema = void 0;
const zod_1 = require("zod");
const validation_middleware_1 = require("../../middleware/validation.middleware");
const auth_enums_1 = require("../../utils/enums/auth.enums");
exports.signupschema = {
    body: zod_1.z.object({
        username: validation_middleware_1.generalfields.username,
        email: validation_middleware_1.generalfields.email,
        password: validation_middleware_1.generalfields.password,
        confirmPassword: validation_middleware_1.generalfields.confirmPassword,
        gender: validation_middleware_1.generalfields.gender.optional(),
        skills: validation_middleware_1.generalfields.skills.optional(),
        age: validation_middleware_1.generalfields.age.optional(),
        phone: validation_middleware_1.generalfields.phone,
    }).superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "password and confirmPassword must be same",
                path: ["confirmPassword"],
            });
        }
        if (data.username.split(" ").length !== 2) {
            ctx.addIssue({
                code: "custom",
                message: "username must be two words",
                path: ["username"],
            });
        }
    })
};
exports.loginschema = {
    body: zod_1.z.object({
        email: validation_middleware_1.generalfields.email,
        password: validation_middleware_1.generalfields.password,
    })
};
exports.confirmEmailschema = {
    body: zod_1.z.object({
        email: validation_middleware_1.generalfields.email,
        otp: validation_middleware_1.generalfields.otp,
    })
};
exports.logoutschema = {
    body: zod_1.z.strictObject({
        flag: zod_1.z.enum(auth_enums_1.logoutTypeenum),
    })
};
