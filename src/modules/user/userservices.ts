import { Request, Response } from "express";
import { notfoundexception } from "../../utils/response/error.response";


class userservices {
    constructor() { }

    getprofile = async (req: Request, res: Response) => {
        return res.status(200).json({ message: "User profile fetched successfully", data: req.user })
    }
}

export default new userservices();