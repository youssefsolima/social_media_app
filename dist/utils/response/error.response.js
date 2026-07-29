"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalerrorhandler = exports.unauthorizedexception = exports.forbiddenexception = exports.conflictexception = exports.notfoundexception = exports.badrequestexception = exports.applicationerror = void 0;
class applicationerror extends Error {
    statusCode;
    constructor(message, options, statusCode = 400) {
        super(message, options);
        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}
exports.applicationerror = applicationerror;
;
class badrequestexception extends applicationerror {
    constructor(message, options) {
        super(message, options, 400);
    }
}
exports.badrequestexception = badrequestexception;
;
class notfoundexception extends applicationerror {
    constructor(message, options) {
        super(message, options, 404);
    }
}
exports.notfoundexception = notfoundexception;
;
class conflictexception extends applicationerror {
    constructor(message, options) {
        super(message, options, 409);
    }
}
exports.conflictexception = conflictexception;
;
class forbiddenexception extends applicationerror {
    constructor(message, options) {
        super(message, options, 403);
    }
}
exports.forbiddenexception = forbiddenexception;
;
class unauthorizedexception extends applicationerror {
    constructor(message, options) {
        super(message, options, 401);
    }
}
exports.unauthorizedexception = unauthorizedexception;
;
const globalerrorhandler = (err, req, res, next) => {
    return res.status(err.statusCode || 500)
        .json({ message: err.message || "Internal server error", stack: err.stack, cause: err.cause });
};
exports.globalerrorhandler = globalerrorhandler;
