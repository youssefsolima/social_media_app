import { Request, Response } from "express";
import { signupDTO } from "./auth.dto";
import { UserModel, huserdocument } from "../../DB/Models/user.model";
import { userrepo } from "../../DB/repostories/user.repo";
import { conflictexception, notfoundexception } from "../../utils/response/error.response";
import { encrypt } from "../../utils/security/encryption";
import { comparehash, generatehash } from "../../utils/security/hash ";
import { genereateotp } from "../../utils/generate.otp";
import { emailEvents } from "../../utils/events/email.event"
import { tokenservices } from "../../utils/services/tokens"
import { logoutTypeenum } from "../../utils/enums/auth.enums";
import { revoketokenkey, set } from "../../DB/repostories/redis.repositry";
import { ACCESS_EXPIRES, CLIENT_ID } from "../../config/config.service";
import { OAuth2Client } from "google-auth-library";
import { providerenum } from "../../utils/enums/auth.enums";

class authenticationservice {
    private _usermodel = new userrepo(UserModel);
    private _tokenservices: tokenservices;
    constructor() {
        this._tokenservices = new tokenservices();
    }

    signup = async (req: Request, res: Response): Promise<Response> => {

        const { username, email, password, phone }: signupDTO = req.body;

        const checkuser = await this._usermodel.findOne({ filter: { email }, select: "email" });
        if (checkuser) throw new conflictexception("user already exists")
        const checkusername = await this._usermodel.findOne({ filter: { username }, select: "username" });
        if (checkusername) throw new conflictexception("username taken")

        const otp = genereateotp();
        await this._usermodel.create({
            data: [{
                username,
                email,
                password,
                phone,
                confirmEmailotp: await generatehash(otp),
            }],
            options: { validateBeforeSave: true }
        });

        return res.status(201).json({ message: "User created successfully" })
    };

    confirmEmail = async (req: Request, res: Response): Promise<Response> => {

        const { email, otp } = req.body;

        const checkuser = await this._usermodel.findOne({
            filter: {
                email,
                confirmEmailotp: { $exists: true },
                confirmemailAt: { $exists: false }
            }
        });
        if (!checkuser) throw new notfoundexception("user not found")


        if (!await comparehash(otp, checkuser.confirmEmailotp!)) throw new notfoundexception("otp is incorrect")

        await this._usermodel.updateone({
            filter: { email },
            update: { confirmEmail: new Date(), $unset: { confirmEmailotp: true } }
        });
        return res.status(200).json({ message: "Email confirmed successfully" })
    };

    login = async (req: Request, res: Response): Promise<Response> => {
        const { email, password } = req.body;
        const checkuser = await this._usermodel.findOne({ filter: { email } });
        if (!checkuser) throw new notfoundexception("user not found")
        if (!await comparehash(password, checkuser.password)) throw new notfoundexception("password is incorrect")
        const credentials = await this._tokenservices.getnewlogincrendentials(checkuser as any);
        return res.status(200).json({ message: "User logged in successfully", credentials })
    }

    logout = async (req: Request, res: Response): Promise<Response> => {
        const { flag } = req.body;
        let status = 200;

        switch (flag) {
            case logoutTypeenum.LOGOUT:
                await set({
                    key: revoketokenkey({ userid: req.decoded!.id, jti: req.decoded!.jti }),
                    value: req.decoded!.jti,
                    ttl: Number(ACCESS_EXPIRES)
                })
                status = 201;
                break;
            case logoutTypeenum.LOGOUT_FROM_ALL:
                await this._usermodel.updateone({
                    filter: { id: req.decoded!.id },
                    update: { changecredentialsAt: new Date() }
                })
                status = 201;
                break;
        }
        return res.status(status).json({ message: "User logged out successfully" })
    }

    verifygoogleaccount = async ({ idtoken }: { idtoken: string }) => {
        const client = new OAuth2Client(CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken: idtoken,
            audience: CLIENT_ID
        });
        const payload = ticket.getPayload();

        return payload
    };

    loginwithgoogle = async (req: Request, res: Response): Promise<Response> => {
        const { idtoken } = req.body;

        const { email, picture, given_name, family_name, email_verified }: any = await this.verifygoogleaccount({ idtoken })

        //logic
        if (!email_verified) throw new notfoundexception("email not verified");

        const user = await this._usermodel.findOne({ filter: { email } })
        if (user) {
            if (user.provider === providerenum.GOOGLE) {
                const credienatials = await this._tokenservices.getnewlogincrendentials(user as any);
                return res.status(200).json({ message: "login successfully", credienatials })
            }
        }

        const newuser = await this._usermodel.create({
            data: [{
                firstname: given_name,
                lastname: family_name,
                email,
                profilepic: picture,
                provider: providerenum.GOOGLE
            },
            ],
        });

        const credienatials = await this._tokenservices.getnewlogincrendentials(newuser as any);
        return res.status(201).json({ message: "User created successfully", credienatials })
    };
}

export default new authenticationservice();