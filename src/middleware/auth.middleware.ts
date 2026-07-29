import { NextFunction, Request, Response } from "express";
import { roleenum, tokentypeenum } from "../utils/enums/auth.enums";
import { tokenservices } from "../utils/services/tokens";
import { badrequestexception } from "../utils/response/error.response";
//import { huserdocument } from "../DB/Models/user.model";
//import { customejwtpayload } from "../utils/services/tokens";

// export interface Irequest extends Request {
//     user?: huserdocument;
//     decoded?: customejwtpayload;
// }


export const authenticayion = ({ tokentype = tokentypeenum.ACCESS }: { tokentype?: tokentypeenum }) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const tokenserivces = new tokenservices();
        if (!req.headers.authorization) throw new badrequestexception("authorization header is required");
        const { user, decoded } = (await tokenserivces.decodetoken({
            authorization: req.headers.authorization,
            tokenType: tokentype
        })) || {};
        req.user = user;
        req.decoded = decoded;
        return next();
    }
};

export const authorization = ({ accessroles = [] }: { accessroles?: roleenum[] }) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        if (!req.user?.role || accessroles.includes(req.user.role)) throw new badrequestexception("unauthorized");
        return next();
    }
}