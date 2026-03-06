import mongoose from "mongoose"


export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL!);
        console.log("db connection done")
    } catch (error) {
         console.log("db connection faield")
    }
}