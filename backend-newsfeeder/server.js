const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const news = [
  { id: 1, title: "Breaking News 1", description: "This is the first news item." },
  { id: 2, title: "Breaking News 2", description: "This is the second news item." },
  { id: 3, title: "Breaking News 3", description: "This is the third news item." }
];

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.get('/api/news', (req, res) => {
  res.json(news);
});

app.get('/api/news/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const article = news.find(n => n.id === id);
  if (article) {
    res.json(article);
  } else {
    res.status(404).json({ message: "News not found" });
  }
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
