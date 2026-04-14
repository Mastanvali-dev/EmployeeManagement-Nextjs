import mongoose from "mongoose";

const MONGODB_URI="mongodb://localhost:27017/employeedb";

export async function connectDB() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}