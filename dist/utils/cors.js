"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsOptions = void 0;
const config_service_1 = require("../config/config.service");
const whitelist = config_service_1.WHITE_LIST;
exports.corsOptions = {
    origin: (origin, callback) => {
        //postman || curl
        if (!origin)
            return callback(null, true);
        // origin of request
        if (whitelist.includes(origin))
            return callback(null, true);
        return callback(new Error("Not allowed by CORS"), false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
};
