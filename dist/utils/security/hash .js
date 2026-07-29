"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparehash = exports.generatehash = void 0;
const bcrypt_1 = require("bcrypt");
const config_service_1 = require("../../config/config.service");
const generatehash = async (plantext, salt = Number(config_service_1.SALT)) => {
    return await (0, bcrypt_1.hash)(plantext, salt);
};
exports.generatehash = generatehash;
const comparehash = async (plantext, hash) => {
    return await (0, bcrypt_1.compare)(plantext, hash);
};
exports.comparehash = comparehash;
