import mongoose from "mongoose";

const connectDB=async ()=>{
    const url=process.env.MONGO_URI;

    if(!url){
        throw new Error("MONGO_URI is not defined i environment variables");
    }

    try {
        await mongoose.connect(url,{
            dbName:"Chatappmicroserviceapp",
        });
        console.log("Connected to MONGODB")
    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
        process.exit(1);
    }
}

export default connectDB;