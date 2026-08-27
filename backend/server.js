const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const http = require("http"); // Add this
const { Server } = require("socket.io"); // Add this

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app); // Wrap app in HTTP server

// Setup Socket.io
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST", "PUT", "DELETE"] },
});

// Make io accessible inside our controllers
app.set("io", io);

io.on("connection", (socket) => {
  console.log(`Socket Connected: ${socket.id}`);

  // Create a private room for each user based on their User ID
  socket.on("joinRoom", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their personal room`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

const PORT = process.env.PORT || 5000;
// Change app.listen to server.listen
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
