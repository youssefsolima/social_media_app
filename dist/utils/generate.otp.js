"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.genereateotp = void 0;
const nanoid_1 = require("nanoid");
const genereateotp = () => {
    const nanoid = (0, nanoid_1.customAlphabet)("0123456789", 6);
    return nanoid();
};
exports.genereateotp = genereateotp;
