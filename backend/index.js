const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/database");
const { app, server } = require("./socket/socket");

require("dotenv").config();

connectDB();

const PORT = process.env.PORT || 5000;

const userRoutes = require("./routes/userRoutes");
const messageRoutes = require("./routes/messageRoute");

// ==========================================
// CORS CONFIG
// ==========================================

const corsOption = {
  origin: "http://localhost:5173",
  credentials: true,
};

// IMPORTANT
app.use(cors(corsOption));

// ==========================================
// MIDDLEWARES
// ==========================================

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// ==========================================
// ROUTES
// ==========================================

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/message", messageRoutes);

// ==========================================
// SERVER
// ==========================================

server.listen(PORT, () => {
  console.log(`Server listen at port ${PORT}`);
});