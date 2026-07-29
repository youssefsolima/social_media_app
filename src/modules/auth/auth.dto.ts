import { z } from "zod";
import { confirmEmailschema, loginschema, logoutschema, signupschema } from "./auth.validation";

export type signupDTO = z.infer<typeof signupschema.body>;
export type loginDTO = z.infer<typeof loginschema.body>;
export type confirmemailDTO = z.infer<typeof confirmEmailschema.body>;
export type logoutDTO = z.infer<typeof logoutschema.body>;
// export type signupDTO = {
//     firstname: string;
//     lastname: string;
//     email: string;
//     password: string;
//     gender: string;
// };