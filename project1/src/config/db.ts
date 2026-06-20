import mongoose from 'mongoose'
import dotenv from 'dotenv';
dotenv.config()

const mongoUrl = process.env.MONGO_URL || "";

const connectDB = async () => {
    try {
        await mongoose.connect(mongoUrl)
        console.log("Mongoose connected")
    }
    catch (error) {
        console.log("Error to connected DB",error)
        process.exit(1)
    }
}

export default connectDB;
