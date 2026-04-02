"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const app = (0, express_1.default)();
// ✅ 1. middlewares first
app.use((0, cors_1.default)({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// ✅ 2. create server and socket after middlewares
const server = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "http://localhost:3000",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    },
});
exports.io = io;
// ✅ 3. socket events
io.on("connection", (socket) => {
    console.log("New user connected:", socket.id);
    socket.on("message", (megs) => {
        io.emit("receive_megs", megs); // ✅ broadcast to all except sender
    });
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});
// ✅ 4. routes
app.get("/", (req, res) => {
    res.status(200).json({ status: "ok", message: "Server is running!" });
});
// ✅ 5. 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});
// ✅ 6. global error handler
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});
exports.default = server;
//# sourceMappingURL=app.js.map