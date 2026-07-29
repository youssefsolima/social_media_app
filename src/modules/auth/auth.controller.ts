import { Router } from "express";
import authServices from "./auth.services";
import * as authvalidation from "./auth.validation";
import { validation } from "../../middleware/validation.middleware";

const router: Router = Router();

router.post("/signup", validation(authvalidation.signupschema), authServices.signup);

router.patch("/confirmemail", validation(authvalidation.confirmEmailschema), authServices.confirmEmail);

router.post("/login", validation(authvalidation.loginschema), authServices.login);

router.patch("/logout", validation(authvalidation.logoutschema), authServices.logout);

router.post("/loginwithgoogle", authServices.loginwithgoogle);


export default router;