import { huserdocument } from "../DB/Models/user.model";
import { customejwtpayload } from "../utils/services/tokens";



declare module "express-serve-static-core" {
    interface Request {
        user?: huserdocument;
        decoded?: customejwtpayload;
    }
}