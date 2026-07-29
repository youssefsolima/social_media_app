"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = exports.authenticayion = void 0;
const auth_enums_1 = require("../utils/enums/auth.enums");
const tokens_1 = require("../utils/services/tokens");
const error_response_1 = require("../utils/response/error.response");
//import { huserdocument } from "../DB/Models/user.model";
//import { customejwtpayload } from "../utils/services/tokens";
// export interface Irequest extends Request {
//     user?: huserdocument;
//     decoded?: customejwtpayload;
// }
const authenticayion = ({ tokentype = auth_enums_1.tokentypeenum.ACCESS }) => {
    return async (req, res, next) => {
        const tokenserivces = new tokens_1.tokenservices();
        if (!req.headers.authorization)
            throw new error_response_1.badrequestexception("authorization header is required");
        const { user, decoded } = (await tokenserivces.decodetoken({
            authorization: req.headers.authorization,
            tokenType: tokentype
        })) || {};
        req.user = user;
        req.decoded = decoded;
        return next();
    };
};
exports.authenticayion = authenticayion;
const authorization = ({ accessroles = [] }) => {
    return async (req, res, next) => {
        if (!req.user?.role || accessroles.includes(req.user.role))
            throw new error_response_1.badrequestexception("unauthorized");
        return next();
    };
};
exports.authorization = authorization;
