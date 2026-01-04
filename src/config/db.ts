import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL as string);
    console.log(`MONGODB CONNECTED`);
  } catch (_error) {
    console.log(`Failed to connect mongodb`);
    process.exit(1);
  }
}
