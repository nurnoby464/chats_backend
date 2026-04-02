"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        const MONGO_URL = process.env.MONGO_URL;
        if (!MONGO_URL) {
            throw new Error("MONGO_URL is not defined in environment variables");
        }
        const conn = await mongoose_1.default.connect(MONGO_URL);
        console.log("mongodb connected", conn.connection.host);
        mongoose_1.default.connection.on("connecting", () => {
            console.log("MongoDB connecting...");
        });
        mongoose_1.default.connection.on("connected", () => {
            console.log("MongoDB connected!");
        });
        mongoose_1.default.connection.on("disconnected", () => {
            console.warn("MongoDB disconnected! Trying to reconnect...");
        });
        mongoose_1.default.connection.on("reconnected", () => {
            console.log("MongoDB reconnected successfully!");
        });
        mongoose_1.default.connection.on("error", (err) => {
            console.error("MongoDB error:", err);
            process.exit(1); // ✅ exit so Heroku restarts fresh
        });
    }
    catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1); // ✅ crash loudly, don't run without DB
    }
};
exports.default = connectDB;
//# sourceMappingURL=db.js.map