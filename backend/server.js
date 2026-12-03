import fs from "fs";
import http from "http";
import path from "path";
import express from "express";
import app from "./app.js";
import { connectDB } from "./lib/db.js";
import { initSocket } from "./lib/socket.js";

const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
const frontendDistDir = path.join(__dirname, "../frontend/dist");
const frontendIndexFile = path.join(frontendDistDir, "index.html");

if (
  process.env.NODE_ENV === "production" &&
  !process.env.VERCEL &&
  fs.existsSync(frontendIndexFile)
) {
  app.use(express.static(frontendDistDir));

  app.use((req, res) => {
    res.sendFile(frontendIndexFile);
  });
} else {
  app.get("/", (req, res) => {
    res.status(200).json({ ok: true, message: "AICH backend is running" });
  });
}

const server = http.createServer(app);
initSocket(server);

const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Server failed to start:", err.message);
    process.exit(1);
  }
};

startServer();
