import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Connected to Database");

    } catch (error) {

        console.log("MongoDB Connection Failed");
        console.log(error.message);

        process.exit(1);
    }
};

export default connectDB;