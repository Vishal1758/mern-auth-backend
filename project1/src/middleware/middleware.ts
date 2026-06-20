import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config()

const auth = (req: Request, res: Response, next: NextFunction) => {
    // extract Jwt token from the request header
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({
            error: "Unauthorized"
        })
    }
    const token = header.split(" ")[1]

    try {
        //verify token 
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
        // console.log(decoded)

        (req as any).user= decoded    //decoded ke value req.use mai dali bcoz next() req ki value next mai pass krta h
        next()
    }
    catch (error) {
        return res.status(400).json({
            message: "Invalid Token",
            error: error
        })
    }
}

export default auth