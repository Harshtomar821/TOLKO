// import express from "express"
// import dotenv from "dotenv"
// import authRoutes from "./routes/auth.route.js"
// import  connectDb  from "./lib/db.js"
// dotenv.config()
// const app= express()

// const PORT= process.env.PORT 

// app.use(express.json()) //middleware to parse json body

// app.use("/api/auth",authRoutes)
 
// app.listen(PORT,()=>{
//     console.log(`Server is running on port ${PORT}`);
// });

import express from "express";
import dotenv from "dotenv";
import connectDB from "./lib/db.js"; // path apne hisaab se adjust karo
import authRoutes from "./routes/auth.route.js";
import cookieParser  from "cookie-parser";
import userRoutes from "./routes/user.route.js";
import chatRoutes from "./routes/chat.route.js";
import cors from "cors";
import path from "path"
// import  onboard  from "./controllers/auth.controller.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve()
app.use(cors({
  origin: "http://localhost:5173", // frontend ka URL
  credentials: true // cookies allow karne ke liye
}))
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes);
app.use("/api/chat",chatRoutes);

if(process.env.NODE_ENV === "production"){
  app.use(express.static(path.join(__dirname,"../frontend/dist")));
  app.get("*",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
  })
}

// ✅ Pehle DB connect hoga, fir server start hoga
const startServer = async () => {
  try {
    await connectDB();  // ye wait karega jab tak DB connect na ho
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect DB:", err.message);
    process.exit(1);//poori process ko end karna bhi jaroori h 
  }
};

startServer();
