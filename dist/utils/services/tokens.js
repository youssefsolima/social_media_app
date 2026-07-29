"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokenservices = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_enums_1 = require("../enums/auth.enums");
const config_service_1 = require("../../config/config.service");
const uuid_1 = require("uuid");
const error_response_1 = require("../response/error.response");
const user_repo_1 = require("../../DB/repostories/user.repo");
const user_model_1 = require("../../DB/Models/user.model");
const redis_repositry_1 = require("../../DB/repostories/redis.repositry");
class tokenservices {
    _userrepo = new user_repo_1.userrepo(user_model_1.UserModel);
    constructor() { }
    sign = async (payload, secret, options) => {
        return jsonwebtoken_1.default.sign(payload, secret, options);
    };
    verify = async (token, secret) => {
        return jsonwebtoken_1.default.verify(token, secret);
    };
    getsignature = ({ signaturelevel = auth_enums_1.signatureenum.USER }) => {
        let signature = { accesssignature: "", refreshsignature: "" };
        switch (signaturelevel) {
            case auth_enums_1.signatureenum.ADMIN:
                signature.accesssignature = config_service_1.TOKEN_ACCESS_ADMIN_SECRET_KEY;
                signature.refreshsignature = config_service_1.TOKEN_REFRESH_ADMIN_SECRET_KEY;
                break;
            default:
                signature.accesssignature = config_service_1.TOKEN_ACCESS_USER_SECRET_KEY;
                signature.refreshsignature = config_service_1.TOKEN_REFRESH_USER_SECRET_KEY;
                break;
        }
        return signature;
    };
    getnewlogincrendentials = async (user) => {
        const signature = await this.getsignature({
            signaturelevel: user.role != auth_enums_1.roleenum.ADMIN ? auth_enums_1.signatureenum.USER : auth_enums_1.signatureenum.ADMIN
        });
        const jwtid = (0, uuid_1.v4)();
        const accesstoken = await this.sign({ id: user._id, jti: jwtid }, signature.accesssignature, { expiresIn: config_service_1.ACCESS_EXPIRES });
        const refreshtoken = await this.sign({ id: user._id, jti: jwtid }, signature.refreshsignature, { expiresIn: config_service_1.REFRESH_EXPIRES });
        return { accesstoken, refreshtoken };
    };
    decodetoken = async ({ authorization, tokenType = auth_enums_1.tokentypeenum.ACCESS }) => {
        if (!authorization)
            throw new error_response_1.badrequestexception("authorization is required");
        const [Bearer, token] = authorization.split(" ") || [];
        if (!Bearer || !token)
            throw new error_response_1.badrequestexception("authorization token is incomplete");
        let signature = await this.getsignature({ signaturelevel: Bearer == "ADMIN" ? auth_enums_1.signatureenum.ADMIN : auth_enums_1.signatureenum.USER });
        const secret = tokenType === auth_enums_1.tokentypeenum.ACCESS ? signature.accesssignature : signature.refreshsignature;
        const decoded = await this.verify(token, secret);
        const isrevoke = await (0, redis_repositry_1.get)({ key: (0, redis_repositry_1.revoketokenkey)({ userid: decoded.id, jti: decoded.jti }) });
        if (isrevoke)
            throw new error_response_1.notfoundexception("token is revoked");
        const user = await this._userrepo.findOne({ filter: { _id: decoded.id } });
        if (!user)
            throw new error_response_1.notfoundexception("user not found");
        return { decoded, user };
    };
}
exports.tokenservices = tokenservices;
