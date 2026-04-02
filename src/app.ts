import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();

// ✅ 1. middlewares first
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ 2. create server and socket after middlewares
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  },
});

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
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok", message: "Server is running!" });
});

// ✅ 5. 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ✅ 6. global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Error:", err.message);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export { io }; // ✅ export io for use in controllers
export default server;
