const express = require("express");
const session = require("express-session");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(session({
  name: "session_id",
  secret: "super-secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // true only in HTTPS
    sameSite: "lax"
  }
}));

app.use("/api", require("./routes/auth"));

app.listen(5000, () => console.log("Server running on 5000"));
