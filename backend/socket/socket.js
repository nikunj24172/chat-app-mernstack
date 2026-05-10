// Import Server class from socket.io
const { Server } = require("socket.io");

// Import built-in http module
const http = require("http");

// Import express framework
const express = require("express");

// Create express application
const app = express();


// ======================================================
// Create HTTP server using express app
// Socket.IO needs actual HTTP server to work
// ======================================================
const server = http.createServer(app);


// ======================================================
// Create Socket.IO server
// Attach socket.io to HTTP server
// ======================================================
const io = new Server(server, {
  cors: {
    // Allow frontend URL to connect
    origin: ["http://localhost:5173"],

    // Allow cookies/auth headers if needed
    credentials: true,
  },
});


// ======================================================
// Object to store online users
// Format:
// {
//    userId : socketId
// }
// ======================================================
const userSocketMap = {};


// ======================================================
// Function to get socket ID of a receiver
// Used for private messaging
// ======================================================
const getReceiverSocketId = (receiverId) => {
  return userSocketMap[receiverId];
};


// ======================================================
// Listen when a new client connects
// ======================================================
io.on("connection", (socket) => {

  // socket.id = unique id automatically generated
  console.log("A user connected:", socket.id);


  // ====================================================
  // Get userId sent from frontend during socket connect
  // Frontend example:
  //
  // io("http://localhost:5000",{
  //    query:{
  //       userId:"123"
  //    }
  // })
  // ====================================================
  const userId = socket.handshake.query.userId;


  // ====================================================
  // Store userId -> socket.id mapping
  // So we can identify which socket belongs to which user
  // ====================================================
  if (userId !== undefined) {
    userSocketMap[userId] = socket.id;
  }


  // ====================================================
  // Send online users list to ALL connected users
  // Object.keys() returns all userIds
  // ====================================================
  io.emit("getOnlineUsers", Object.keys(userSocketMap));


  // ====================================================
  // Listen when user disconnects
  // ====================================================
  socket.on("disconnect", () => {

    console.log("User disconnected:", socket.id);

    // Remove user from online users object
    delete userSocketMap[userId];

    // Update online users list for everyone
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});


// ======================================================
// Export everything
// ======================================================
module.exports = {
  app,
  io,
  server,
  getReceiverSocketId,
};