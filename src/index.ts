import app from "./app";
import connectDB from "./db";
import dotenv from "dotenv";
dotenv.config(); // 
const PORT = process.env.PORT || 5000;
const start = async () => {
  try {
    await connectDB();
    app.listen(process.env.PORT, () => {
      console.log(`Server running at http://localhost:${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1); // ✅ exit if startup fails
  }
};

// ✅ handle unhandled promise rejections globally
process.on("unhandledRejection", (error) => {
  console.error("Unhandled Rejection:", error);
  process.exit(1);
});

// ✅ handle uncaught exceptions globally
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

start();
