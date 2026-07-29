import { z } from "zod";
import { generalfields } from "../../middleware/validation.middleware";
import { logoutTypeenum } from "../../utils/enums/auth.enums";

export const signupschema = {
    body: z.object({
        username: generalfields.username,
        email: generalfields.email,
        password: generalfields.password,
        confirmPassword: generalfields.confirmPassword,
        gender: generalfields.gender.optional(),
        skills: generalfields.skills.optional(),
        age: generalfields.age.optional(),
        phone: generalfields.phone,
    }).superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "password and confirmPassword must be same",
                path: ["confirmPassword"],
            })
        }
        if (data.username.split(" ").length !== 2) {
            ctx.addIssue({
                code: "custom",
                message: "username must be two words",
                path: ["username"],
            })
        }
    })
};

export const loginschema = {
    body: z.object({
        email: generalfields.email,
        password: generalfields.password,
    })
};

export const confirmEmailschema = {
    body: z.object({
        email: generalfields.email,
        otp: generalfields.otp,
    })
};

export const logoutschema = {
    body: z.strictObject({
        flag: z.enum(logoutTypeenum),
    })
};
