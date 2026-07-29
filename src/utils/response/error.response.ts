import { Request, Response, NextFunction } from "express";

export interface ierror extends Error {
    statusCode: number;
}

export class applicationerror extends Error {
    constructor(message: string, options?: ErrorOptions, public statusCode: number = 400) {
        super(message, options);
        this.name = this.constructor.name;
    }

};

export class badrequestexception extends applicationerror {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 400);
    }
};

export class notfoundexception extends applicationerror {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 404);
    }
};

export class conflictexception extends applicationerror {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 409);
    }
};

export class forbiddenexception extends applicationerror {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 403);
    }
};

export class unauthorizedexception extends applicationerror {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 401);
    }
};

export const globalerrorhandler = (err: ierror, req: Request, res: Response, next: NextFunction) => {
    return res.status(err.statusCode || 500)
        .json({ message: err.message || "Internal server error", stack: err.stack, cause: err.cause });
}