import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import "dotenv/config"
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

//app config
const app=express();
const PORT=4000;

//middleware
app.use(express.json());  //it will parse the request from frontend to backend.
app.use(cors()); //using this backened can be accessed from any frontend.

//db connection
connectDB();


//api endpoints
app.use("/api/food",foodRouter);
app.use("/images",express.static("uploads"));
app.use("/api/user",userRouter);
app.use("/api/cart",cartRouter);
app.use("/api/order",orderRouter);

app.get("/",(req,res)=>{
    res.send("API Working");
});

app.listen(PORT,()=>{
    console.log(`Server Started on http://localhost:${PORT}`);
})
