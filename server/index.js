import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 3500;
const app = express();
const server = createServer(app);

app.use(express.static("public"));

const io = new Server(server, {
  cors: {
    origin:
      process.env.NODE_ENV === "production"
        ? false
        : [
            "http://localhost:5173",
            "http://localhost:5500",
            "http://localhost:3000",
            "http://127.0.0.1:5500",
          ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log(`user ${socket.id} connected`);

  socket.emit("message", "Welcome to the chat!");

  socket.broadcast.emit("message", `${socket.id.slice(0, 6)}: connected`);

  socket.on("message", (data) => {
    console.log(`Message from ${socket.id}: ${data}`);
    socket.broadcast.emit("message", `${socket.id.slice(0, 6)}: ${data}`);
  });
  socket.on("disconnect", () => {
    console.log(`${socket.id} disconnected`);
    socket.broadcast.emit("message", `${socket.id.slice(0, 6)}: disconnected`);
  });

  socket.on("activity", (name) => {
    socket.broadcast.emit("activity", `${socket.id.slice(0, 6)}: is typing...`);
  });
});


server.listen(PORT, () => {
  console.log(`listening on *:${PORT}`);
});
