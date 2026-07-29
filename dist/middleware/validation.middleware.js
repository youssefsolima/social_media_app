"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generalfields = exports.validation = void 0;
const error_response_1 = require("../utils/response/error.response");
const zod_1 = require("zod");
const validation = (schema) => {
    return (req, res, next) => {
        const validationerror = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key])
                continue;
            const validationresult = schema[key].safeParse(req[key]);
            if (!validationresult.success) {
                const error = validationresult.error;
                validationerror.push({
                    key,
                    issues: error.issues.map((issue) => {
                        return {
                            message: issue.message,
                            path: issue.path,
                            code: issue.code
                        };
                    })
                });
            }
        }
        if (validationerror.length > 0) {
            throw new error_response_1.badrequestexception("Validation error", { cause: validationerror });
        }
        return next();
    };
};
exports.validation = validation;
exports.generalfields = {
    username: zod_1.z.string({ error: "username is required" }).min(3).max(20),
    email: zod_1.z.email({ error: "email is required" }),
    password: zod_1.z.string({ error: "password is required" }).min(8).max(100),
    confirmPassword: zod_1.z.string({ error: "confirmPassword is required" }).min(8).max(100),
    gender: zod_1.z.enum(["male", "female"], { error: "gender is required" }).optional(),
    skills: zod_1.z.array(zod_1.z.string()).optional(),
    age: zod_1.z.number({ error: "age is required" }).positive().int().optional(),
    phone: zod_1.z.string({ error: "phone is required" }),
    otp: zod_1.z.string({ error: "otp is required" }).length(6),
};
