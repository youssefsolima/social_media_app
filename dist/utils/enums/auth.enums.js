"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.providerenum = exports.logoutTypeenum = exports.tokentypeenum = exports.signatureenum = exports.roleenum = exports.genderenum = void 0;
var genderenum;
(function (genderenum) {
    genderenum["MALE"] = "MALE";
    genderenum["FEMALE"] = "FEMALE";
})(genderenum || (exports.genderenum = genderenum = {}));
var roleenum;
(function (roleenum) {
    roleenum["USER"] = "USER";
    roleenum["ADMIN"] = "ADMIN";
})(roleenum || (exports.roleenum = roleenum = {}));
var signatureenum;
(function (signatureenum) {
    signatureenum[signatureenum["USER"] = 0] = "USER";
    signatureenum[signatureenum["ADMIN"] = 1] = "ADMIN";
})(signatureenum || (exports.signatureenum = signatureenum = {}));
var tokentypeenum;
(function (tokentypeenum) {
    tokentypeenum["ACCESS"] = "ACCESS";
    tokentypeenum["REFRESH"] = "REFRESH";
})(tokentypeenum || (exports.tokentypeenum = tokentypeenum = {}));
var logoutTypeenum;
(function (logoutTypeenum) {
    logoutTypeenum["LOGOUT_FROM_ALL"] = "LOGOUT_FROM_ALL";
    logoutTypeenum["LOGOUT"] = "LOGOUT";
})(logoutTypeenum || (exports.logoutTypeenum = logoutTypeenum = {}));
var providerenum;
(function (providerenum) {
    providerenum["GOOGLE"] = "GOOGLE";
    providerenum["FACEBOOK"] = "FACEBOOK";
    providerenum["GITHUB"] = "GITHUB";
    providerenum["SYSTEM"] = "SYSTEM";
})(providerenum || (exports.providerenum = providerenum = {}));
