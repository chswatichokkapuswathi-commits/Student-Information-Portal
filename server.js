const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const path = require("path");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

// frontend serve చేయడానికి
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});