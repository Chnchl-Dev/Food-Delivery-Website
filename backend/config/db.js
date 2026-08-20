import mongoose from "mongoose";
import dns from 'dns'
dns.setServers(['8.8.8.8','8.8.4.4'])

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB Connected");
        //console.log("Database Name:", mongoose.connection.name);
        //console.log("Collections:", await mongoose.connection.db.listCollections().toArray());
    } catch (error) {
        console.log("Database Connection Error:", error);
        process.exit(1);
    }
};