import mongoose from "mongoose";

async function connectdb(){
    try{
        const res=await mongoose.connect(process.env.Mongoose_local_url);
        console.log("Database connected successfully");
    }
    catch(err){
        console.log("Error connecting to database",err);
    }   
}

export default connectdb;