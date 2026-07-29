import { Router } from "express";
import { authenticayion } from "../../middleware/auth.middleware";
import { tokentypeenum } from "../../utils/enums/auth.enums";
import userservices from "./userservices";

const router: Router = Router();

router.get("/profile", authenticayion({ tokentype: tokentypeenum.ACCESS }), userservices.getprofile);

export default router;
