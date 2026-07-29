import mongoose from "mongoose";
import { DB_URL } from "../config/config.service";

const dbconnection = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("Database connected successfully");
        });
        const connection = await mongoose.connect(DB_URL as string, {
            serverSelectionTimeoutMS: 5000,
        })
    }
    catch (error) {
        console.error("Database connection error", error);
    }
}
export default dbconnection;

