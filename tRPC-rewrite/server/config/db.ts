import mongoose from 'mongoose'
import 'dotenv/config'

export const connectDb = async ()=>{
    try {
        if(!process.env.MONGO_URI){
            throw new Error('Mongo URL not provided');
        }
    // Replace with your local URI or MongoDB Atlas connection string
    const conn = await mongoose.connect(String(process.env.MONGO_URI));
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error:any) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
}