import express, { Router } from "express";
import cors from "cors";
import { readdirSync } from "fs";
import mongoose from "mongoose";
import csrf from "csurf";
import cookieParser from "cookie-parser";
const morgan = require("morgan");
require("dotenv").config();
const { Server } = require("socket.io");
const http = require("http");

/////fileupload
const path = require('path');
const fileRoute = require('./ruutesf/file');
const itfileRoute = require('./ruutesf/itfile');
const csAssignment = require("./ruutesf/csAssignment")
const itAssignment = require("./ruutesf/itAssignment")
const submitAsscs= require('./ruutesf/submitasscs')
const submitAssit= require('./ruutesf/submitassit')
const assresultcs= require('./ruutesf/assignmentresultcs')
const assresultit= require('./ruutesf/assignmentresultit')
/////////


const csrfProtection = csrf({ cookie: true });
// create express app
const app = express();
/////
app.use(cors());
app.use(express.static(path.join(__dirname, '..', 'build')));
app.use(fileRoute);
app.use(itfileRoute);
app.use(csAssignment);
app.use(itAssignment);
app.use(submitAsscs);
app.use(submitAssit);
app.use(assresultcs);
app.use(assresultit);
//////
// db
mongoose
  .connect(process.env.DATABASE, {
  
  })
  .then(() => console.log("**DB CONNECTED**"))
  .catch((err) => console.log("DB CONNECTION ERR => ", err));

// apply middlewares

app.use(express.json());
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

// route
readdirSync("./routes").map((r) => app.use("/api", require(`./routes/${r}`)));
// csrf
app.use(csrfProtection);

app.get("/api/csrf-token", (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});


// port
const port = process.env.PORT || 8000;

app.listen(port, () => console.log(`Server is running on port ${port}`));


///////////******* */ chat
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on("join_room", (data) => {
    socket.join(data);
    console.log(`User with ID: ${socket.id} joined room: ${data}`);
  });

  socket.on("send_message", (data) => {
    socket.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected", socket.id);
  });
});


server.listen(8001, () => {
  console.log("SERVER RUNNING");
});
// ////////*************** */
