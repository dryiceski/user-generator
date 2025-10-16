import mongoose from "mongoose";

const MongoURI = "mongodb://localhost:27017/backend-learning"

async function connectMongoDB() {
    try {
       await mongoose.connect(MongoURI);
        console.log("MongoDB connected!!"); 
    } catch (error) {
        console.log(error);
    }
    
}
export default connectMongoDB