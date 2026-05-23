import mongoose from "mongoose";
import bcrypt from "bcrypt";
import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import userModel from "./models/userModel.js";
import foodModel from "./models/foodModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initializeAdminAndData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected for Seeding");

        // 1. Create Admin User
        const adminEmail = "admin@quickbite.com";
        const adminExists = await userModel.findOne({ email: adminEmail });

        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash("admin123", salt);

            const newAdmin = new userModel({
                name: "Admin User",
                email: adminEmail,
                password: hashedPassword,
            });

            await newAdmin.save();
            console.log("Admin User Created (admin@quickbite.com / admin123)");
        } else {
            console.log("Admin User already exists.");
        }

        // 2. Copy Images
        const frontendAssetsPath = path.join(__dirname, "..", "frontend", "src", "assets");
        const backendUploadsPath = path.join(__dirname, "uploads");

        if (!fs.existsSync(backendUploadsPath)) {
            fs.mkdirSync(backendUploadsPath, { recursive: true });
        }

        if (fs.existsSync(frontendAssetsPath)) {
            const files = fs.readdirSync(frontendAssetsPath);
            let copiedCount = 0;
            files.forEach(file => {
                if (file.startsWith("food_") && file.endsWith(".png")) {
                    const sourceFile = path.join(frontendAssetsPath, file);
                    const destFile = path.join(backendUploadsPath, file);
                    
                    if (!fs.existsSync(destFile)) {
                        fs.copyFileSync(sourceFile, destFile);
                        copiedCount++;
                    }
                }
            });
            console.log(`Copied ${copiedCount} food images to backend uploads folder.`);
        } else {
            console.log("Frontend assets folder not found. Skipping image copy.");
        }

        // 3. Seed Food Data
        console.log("Clearing existing food items...");
        await foodModel.deleteMany({});
        
        console.log("Seeding initial data...");
        const initialFoods = [
            {
                name: "Greek Salad",
                description: "Food provides essential nutrients for overall health and well-being",
                price: 12,
                image: "food_1.png",
                category: "Salad"
            },
            {
                name: "Veg Salad",
                description: "Food provides essential nutrients for overall health and well-being",
                price: 18,
                image: "food_2.png",
                category: "Salad"
            },
            {
                name: "Chicken Rolls",
                description: "Food provides essential nutrients for overall health and well-being",
                price: 20,
                image: "food_7.png",
                category: "Rolls"
            },
            {
                name: "Ripple Ice Cream",
                description: "Food provides essential nutrients for overall health and well-being",
                price: 14,
                image: "food_9.png",
                category: "Deserts"
            },
            {
                name: "Chicken Sandwich",
                description: "Food provides essential nutrients for overall health and well-being",
                price: 12,
                image: "food_13.png",
                category: "Sandwich"
            },
            {
                name: "Tomato Pasta",
                description: "Special signature pasta",
                price: 18,
                image: "food_26.png",
                category: "Pasta"
            }
        ];
        
        await foodModel.insertMany(initialFoods);
        console.log("Initial food data seeded successfully.");

        console.log("Seeding complete. Exiting...");
        process.exit(0);

    } catch (error) {
        console.error("Error during seeding:", error);
        process.exit(1);
    }
};

initializeAdminAndData();
