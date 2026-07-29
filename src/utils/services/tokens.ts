import jwt, { JwtPayload } from "jsonwebtoken";
import { roleenum, signatureenum, tokentypeenum } from "../enums/auth.enums";
import { ACCESS_EXPIRES, REFRESH_EXPIRES, TOKEN_ACCESS_ADMIN_SECRET_KEY, TOKEN_ACCESS_USER_SECRET_KEY, TOKEN_REFRESH_ADMIN_SECRET_KEY, TOKEN_REFRESH_USER_SECRET_KEY } from "../../config/config.service";
import { v4 as uuidv4 } from "uuid";
import { badrequestexception, notfoundexception } from "../response/error.response";
import { userrepo } from "../../DB/repostories/user.repo";
import { huserdocument, UserModel } from "../../DB/Models/user.model";
import { get, revoketokenkey } from "../../DB/repostories/redis.repositry";

export interface customejwtpayload extends JwtPayload {
    id: string;
    jti: string;
}


export class tokenservices {
    private _userrepo = new userrepo(UserModel);
    constructor() { }

    sign = async (payload: object, secret: string, options?: jwt.SignOptions): Promise<string> => {
        return jwt.sign(payload, secret, options)
    }

    verify = async (token: string, secret: string): Promise<customejwtpayload> => {
        return jwt.verify(token, secret) as customejwtpayload
    }

    getsignature = ({ signaturelevel = signatureenum.USER }) => {
        let signature: { accesssignature: string; refreshsignature: string } =
            { accesssignature: "", refreshsignature: "" }

        switch (signaturelevel) {
            case signatureenum.ADMIN:
                signature.accesssignature = TOKEN_ACCESS_ADMIN_SECRET_KEY as string;
                signature.refreshsignature = TOKEN_REFRESH_ADMIN_SECRET_KEY as string;
                break;

            default:
                signature.accesssignature = TOKEN_ACCESS_USER_SECRET_KEY as string;
                signature.refreshsignature = TOKEN_REFRESH_USER_SECRET_KEY as string;
                break;
        }
        return signature;
    }

    getnewlogincrendentials = async (user: { _id: string; role: roleenum }) => {
        const signature = await this.getsignature({
            signaturelevel:
                user.role != roleenum.ADMIN ? signatureenum.USER : signatureenum.ADMIN
        })
        const jwtid = uuidv4();
        const accesstoken = await this.sign({ id: user._id, jti: jwtid }, signature.accesssignature, { expiresIn: ACCESS_EXPIRES } as jwt.SignOptions)
        const refreshtoken = await this.sign({ id: user._id, jti: jwtid }, signature.refreshsignature, { expiresIn: REFRESH_EXPIRES } as jwt.SignOptions)
        return { accesstoken, refreshtoken }
    }

    decodetoken = async ({ authorization, tokenType = tokentypeenum.ACCESS }:
        { authorization: string, tokenType?: tokentypeenum }): Promise<{ user: huserdocument, decoded: customejwtpayload }> => {
        if (!authorization) throw new badrequestexception("authorization is required");
        const [Bearer, token] = authorization.split(" ") || [];
        if (!Bearer || !token) throw new badrequestexception("authorization token is incomplete");

        let signature = await this.getsignature({ signaturelevel: Bearer == "ADMIN" ? signatureenum.ADMIN : signatureenum.USER });
        const secret = tokenType === tokentypeenum.ACCESS ? signature.accesssignature : signature.refreshsignature;

        const decoded = await this.verify(token, secret);

        const isrevoke = await get({ key: revoketokenkey({ userid: decoded.id, jti: decoded.jti }) })
        if (isrevoke) throw new notfoundexception("token is revoked");

        const user = await this._userrepo.findOne({ filter: { _id: decoded.id } });
        if (!user) throw new notfoundexception("user not found");

        return { decoded, user };
    }
}