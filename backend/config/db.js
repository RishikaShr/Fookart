import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://Rishika:Rishika1304@cluster0.arfkc.mongodb.net/food-del").then(() => {
        console.log("DataBase connected!!");
    });
}