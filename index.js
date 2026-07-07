const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const todoRoutes = require("./routes/todos");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/homework3";
const LOCAL_FALLBACK_URL = "mongodb://localhost:27017/homework3";

function maskCredentials(uri) {
  return uri.replace(/:\/\/([^:@/]+):([^@]+)@/, "://$1:***@");
}

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, Node.js!");
});

app.use("/api/todos", todoRoutes);

async function start() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("연결 성공:", maskCredentials(MONGO_URL));
  } catch (err) {
    console.error("MONGO_URL 연결 실패, 로컬 MongoDB로 대체 시도:", err.message);
    try {
      await mongoose.connect(LOCAL_FALLBACK_URL);
      console.log("연결 성공(로컬 대체):", LOCAL_FALLBACK_URL);
    } catch (fallbackErr) {
      console.error("MongoDB 연결 실패:", fallbackErr.message);
      return;
    }
  }
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
