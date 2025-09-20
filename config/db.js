import mongoose from "mongoose";

export const connectDB = async () => {
    const MONGODB_URI = 'mongodb+srv://TIARA:Adetorera12@cluster0.ct43lyh.mongodb.net/express'
await mongoose.connect(MONGODB_URI).then(()=>{
    console.log('Connected to MongoDB')
})
} 

