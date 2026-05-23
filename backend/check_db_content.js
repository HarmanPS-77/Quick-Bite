import mongoose from "mongoose";
import "dotenv/config";
import foodModel from "./models/foodModel.js";
import userModel from "./models/userModel.js";

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB:", process.env.MONGO_URI);
        
        const foodCount = await foodModel.countDocuments();
        const userCount = await userModel.countDocuments();
        
        console.log("Total Food Items:", foodCount);
        console.log("Total Users:", userCount);
        
        if (foodCount > 0) {
            const foods = await foodModel.find().limit(5);
            console.log("First 5 food items:", JSON.stringify(foods, null, 2));
        }
        
        if (userCount > 0) {
            const users = await userModel.find().limit(5).select("-password");
            console.log("First 5 users:", JSON.stringify(users, null, 2));
        }
        
        process.exit(0);
    } catch (error) {
        console.error("DB Check Failed:", error);
        process.exit(1);
    }
};

checkDB();
