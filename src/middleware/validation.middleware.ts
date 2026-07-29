import { NextFunction, Request, Response } from "express";
import { badrequestexception } from "../utils/response/error.response";
import { z } from "zod";

type keyreqtype = keyof Request;
type schematype = Partial<Record<keyreqtype, z.ZodType>>;


export const validation = (schema: schematype) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const validationerror: Array<{
            key: keyreqtype,
            issues: Array<{ message: string, path: (string | number | symbol)[] }>
        }> = [];

        for (const key of Object.keys(schema) as keyreqtype[]) {
            if (!schema[key]) continue;
            const validationresult = schema[key].safeParse(req[key]);
            if (!validationresult.success) {
                const error = validationresult.error as z.ZodError;
                validationerror.push({
                    key,
                    issues: error.issues.map((issue) => {
                        return {
                            message: issue.message,
                            path: issue.path,
                            code: issue.code
                        }
                    })
                });
            }
        }

        if (validationerror.length > 0) {
            throw new badrequestexception("Validation error", { cause: validationerror });
        }

        return next() as unknown as NextFunction;

    }
}

export const generalfields = {
    username: z.string({ error: "username is required" }).min(3).max(20),
    email: z.email({ error: "email is required" }),
    password: z.string({ error: "password is required" }).min(8).max(100),
    confirmPassword: z.string({ error: "confirmPassword is required" }).min(8).max(100),
    gender: z.enum(["male", "female"], { error: "gender is required" }).optional(),
    skills: z.array(z.string()).optional(),
    age: z.number({ error: "age is required" }).positive().int().optional(),
    phone: z.string({ error: "phone is required" }),
    otp: z.string({ error: "otp is required" }).length(6),

}