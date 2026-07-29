"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userrepo = void 0;
const database_repositry_1 = require("./database.repositry");
class userrepo extends database_repositry_1.DataRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
exports.userrepo = userrepo;
