import { DataRepository } from "./database.repositry";
import { iUser, UserModel } from "../Models/user.model";
import { Model } from "mongoose";


export class userrepo extends DataRepository<iUser> {
    constructor(protected override readonly model: Model<iUser>) {
        super(model);
    }
}