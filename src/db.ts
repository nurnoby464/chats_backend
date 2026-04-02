import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const MONGO_URL = process.env.MONGO_URL;
    if (!MONGO_URL) {
      throw new Error("MONGO_URL is not defined in environment variables");
    }
    const conn = await mongoose.connect(MONGO_URL);
    console.log("mongodb connected", conn.connection.host);
    mongoose.connection.on("connecting", () => {
      console.log("MongoDB connecting...");
    });

    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected!");
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected! Trying to reconnect...");
    });

    mongoose.connection.on("reconnected", () => {
      console.log("MongoDB reconnected successfully!");
    });

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB error:", err);
      process.exit(1); // ✅ exit so Heroku restarts fresh
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1); // ✅ crash loudly, don't run without DB
  }
};
export default connectDB;
