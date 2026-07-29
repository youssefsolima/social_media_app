"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class userservices {
    constructor() { }
    getprofile = async (req, res) => {
        return res.status(200).json({ message: "User profile fetched successfully", data: req.user });
    };
}
exports.default = new userservices();
