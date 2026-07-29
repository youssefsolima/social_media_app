"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const config_service_1 = require("../config/config.service");
const dbconnection = async () => {
    try {
        mongoose_1.default.connection.on("connected", () => {
            console.log("Database connected successfully");
        });
        const connection = await mongoose_1.default.connect(config_service_1.DB_URL, {
            serverSelectionTimeoutMS: 5000,
        });
    }
    catch (error) {
        console.error("Database connection error", error);
    }
};
exports.default = dbconnection;
