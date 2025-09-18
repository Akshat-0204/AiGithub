import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectToMongo = async ():Promise<void> =>{
    try{
        if(!process.env.MONGO_URI){
            throw new Error("No connection String found!")

        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to mongoose");
    }
    catch(err){
        console.log("Error caught : ", err);
        throw err;


    }
}

export default connectToMongo;
