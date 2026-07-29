import { CorsOptions } from "cors";
import { WHITE_LIST } from "../config/config.service";

const whitelist: string[] = WHITE_LIST;


export const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        //postman || curl
        if (!origin) return callback(null, true);
        // origin of request
        if (whitelist.includes(origin)) return callback(null, true);

        return callback(new Error("Not allowed by CORS"), false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
};

