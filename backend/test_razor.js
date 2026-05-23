import Razorpay from "razorpay";
import "dotenv/config";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const testConnection = async () => {
    try {
        console.log("Testing Razorpay connection with Key ID:", process.env.RAZORPAY_KEY_ID);
        // Try to fetch a single order or just ping
        const orders = await razorpay.orders.all({ count: 1 });
        console.log("Successfully connected to Razorpay!");
        console.log("Orders found:", orders.items.length);
        process.exit(0);
    } catch (error) {
        console.error("Razorpay Connection Failed!");
        if (error.error) {
            console.error("Error Description:", error.error.description);
        } else {
            console.error("Full Error:", error);
        }
        process.exit(1);
    }
};

testConnection();
