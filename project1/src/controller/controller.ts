import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()
import userSchema from '../models/users/models'

const signup = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        //validation to check
        if (!name || !email || !password) {
            return res.status(400).json({
                success: "fail",
                message: "All field required"
            })
        }

        //Step 2 check user already exist or not
        const existingEmail = await userSchema.findOne({ email })

        if (existingEmail) {
            return res.status(400).json({
                message: `This email ${existingEmail.email} already exist use new`
            })
        }

        //hash password

        const hashedPassword = await bcrypt.hash(password, 10)

        // step 3 user create
        const user = await userSchema.create({
            name,
            email,
            password: hashedPassword
        })
        res.status(201).json({
            message: ` ${name} User Created successfullly`
        })
    }
    catch (error) {
        return res.status(500).json({
            message: "server error",
            error: error
        })
    }
}
const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if(!email || !password){
            return res.status(400).json({
                message: "All field required"
            })
        }

        //Find Email from the DB
        const user = await userSchema.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: 'user not found'
            })
        }

        //compare password
        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
        return res.status(401).json({
            success : "false",
            message: "Invalid credentials"
        })
        }

        const token = jwt.sign(                //jwt.sign yeh function jwt banata hai
        {id: user._id,email: user.email},            // yeah data token ke andar store hoga (first argument)
        process.env.JWT_SECRET as string,         // secret key (second argument)
        {expiresIn :"1d"}                       //expiresIn: "1h"   // 1 hour  expiresIn: "7d"   // 7 days expiresIn: "30m"  // 30 minutes
        )

        res.status(200).json({
            message: "Login successfully",
            token: token
        })
    }
    catch (error) {
 return res.status(500).json({
    message: "server error",
    error: error
 })
    }
}
const getProfile = async(req: Request, res: Response)=>
{
    try{
const userData = (req as any).user       //Middleware se user nikalo

//DB se user niklao so humne basically user id and user email diya tha token mai to hume decoded krke bo h nilega 
// to hume usse h vlaues nikalni pdengi user ki

const user = await userSchema.findById(
    userData.id      // get user details by id and hide password
).select("-password");

res.status(200).json({
    success: true,
    user: user
})
    }
    catch(error){
res.status(500).json({
message: "server error "
})
    }

}
export { signup, login , getProfile}