"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const auth_enums_1 = require("../../utils/enums/auth.enums");
const userservices_1 = __importDefault(require("./userservices"));
const router = (0, express_1.Router)();
router.get("/profile", (0, auth_middleware_1.authenticayion)({ tokentype: auth_enums_1.tokentypeenum.ACCESS }), userservices_1.default.getprofile);
exports.default = router;
