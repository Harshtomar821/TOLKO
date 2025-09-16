import mongoose from "mongoose"
 const connectDB= async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MONGODB is connected");
    }
    catch(err){
        console.log(err)
        console.log("MONGODB is not connected");
        process.exit(1);
    }
}
export default connectDB

