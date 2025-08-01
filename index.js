// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.use(cors());

io.on("connection", (socket) => {
  const room = socket.handshake.query.room;
  if (room) {
    socket.join(room);
    console.log(`User joined room: ${room}`);

    socket.on("play", () => {
      socket.to(room).emit("play");
    });

    socket.on("pause", () => {
      socket.to(room).emit("pause");
    });

    socket.on("disconnect", () => {
      console.log(`User left room: ${room}`);
    });
  }
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
