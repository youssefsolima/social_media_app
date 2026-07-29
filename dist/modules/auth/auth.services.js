"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../DB/Models/user.model");
const user_repo_1 = require("../../DB/repostories/user.repo");
const error_response_1 = require("../../utils/response/error.response");
const hash_1 = require("../../utils/security/hash ");
const generate_otp_1 = require("../../utils/generate.otp");
const tokens_1 = require("../../utils/services/tokens");
const auth_enums_1 = require("../../utils/enums/auth.enums");
const redis_repositry_1 = require("../../DB/repostories/redis.repositry");
const config_service_1 = require("../../config/config.service");
const google_auth_library_1 = require("google-auth-library");
const auth_enums_2 = require("../../utils/enums/auth.enums");
class authenticationservice {
    _usermodel = new user_repo_1.userrepo(user_model_1.UserModel);
    _tokenservices;
    constructor() {
        this._tokenservices = new tokens_1.tokenservices();
    }
    signup = async (req, res) => {
        const { username, email, password, phone } = req.body;
        const checkuser = await this._usermodel.findOne({ filter: { email }, select: "email" });
        if (checkuser)
            throw new error_response_1.conflictexception("user already exists");
        const checkusername = await this._usermodel.findOne({ filter: { username }, select: "username" });
        if (checkusername)
            throw new error_response_1.conflictexception("username taken");
        const otp = (0, generate_otp_1.genereateotp)();
        await this._usermodel.create({
            data: [{
                    username,
                    email,
                    password,
                    phone,
                    confirmEmailotp: await (0, hash_1.generatehash)(otp),
                }],
            options: { validateBeforeSave: true }
        });
        return res.status(201).json({ message: "User created successfully" });
    };
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const checkuser = await this._usermodel.findOne({
            filter: {
                email,
                confirmEmailotp: { $exists: true },
                confirmemailAt: { $exists: false }
            }
        });
        if (!checkuser)
            throw new error_response_1.notfoundexception("user not found");
        if (!await (0, hash_1.comparehash)(otp, checkuser.confirmEmailotp))
            throw new error_response_1.notfoundexception("otp is incorrect");
        await this._usermodel.updateone({
            filter: { email },
            update: { confirmEmail: new Date(), $unset: { confirmEmailotp: true } }
        });
        return res.status(200).json({ message: "Email confirmed successfully" });
    };
    login = async (req, res) => {
        const { email, password } = req.body;
        const checkuser = await this._usermodel.findOne({ filter: { email } });
        if (!checkuser)
            throw new error_response_1.notfoundexception("user not found");
        if (!await (0, hash_1.comparehash)(password, checkuser.password))
            throw new error_response_1.notfoundexception("password is incorrect");
        const credentials = await this._tokenservices.getnewlogincrendentials(checkuser);
        return res.status(200).json({ message: "User logged in successfully", credentials });
    };
    logout = async (req, res) => {
        const { flag } = req.body;
        let status = 200;
        switch (flag) {
            case auth_enums_1.logoutTypeenum.LOGOUT:
                await (0, redis_repositry_1.set)({
                    key: (0, redis_repositry_1.revoketokenkey)({ userid: req.decoded.id, jti: req.decoded.jti }),
                    value: req.decoded.jti,
                    ttl: Number(config_service_1.ACCESS_EXPIRES)
                });
                status = 201;
                break;
            case auth_enums_1.logoutTypeenum.LOGOUT_FROM_ALL:
                await this._usermodel.updateone({
                    filter: { id: req.decoded.id },
                    update: { changecredentialsAt: new Date() }
                });
                status = 201;
                break;
        }
        return res.status(status).json({ message: "User logged out successfully" });
    };
    verifygoogleaccount = async ({ idtoken }) => {
        const client = new google_auth_library_1.OAuth2Client(config_service_1.CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken: idtoken,
            audience: config_service_1.CLIENT_ID
        });
        const payload = ticket.getPayload();
        return payload;
    };
    loginwithgoogle = async (req, res) => {
        const { idtoken } = req.body;
        const { email, picture, given_name, family_name, email_verified } = await this.verifygoogleaccount({ idtoken });
        //logic
        if (!email_verified)
            throw new error_response_1.notfoundexception("email not verified");
        const user = await this._usermodel.findOne({ filter: { email } });
        if (user) {
            if (user.provider === auth_enums_2.providerenum.GOOGLE) {
                const credienatials = await this._tokenservices.getnewlogincrendentials(user);
                return res.status(200).json({ message: "login successfully", credienatials });
            }
        }
        const newuser = await this._usermodel.create({
            data: [{
                    firstname: given_name,
                    lastname: family_name,
                    email,
                    profilepic: picture,
                    provider: auth_enums_2.providerenum.GOOGLE
                },
            ],
        });
        const credienatials = await this._tokenservices.getnewlogincrendentials(newuser);
        return res.status(201).json({ message: "User created successfully", credienatials });
    };
}
exports.default = new authenticationservice();
