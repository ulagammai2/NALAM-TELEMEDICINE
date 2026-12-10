// server/server.js
// NALAM (நலம்) Express Backend Server

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// Root route health check
app.get('/', (req, res) => {
  res.json({
    project: "NALAM (நலம்) Smart Telemedicine Platform",
    status: "Active & Serving Rural Telehealth Network",
    version: "1.0.0",
    docs: "/api/health"
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: "Healthy",
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? "Connected to MongoDB" : "In-Memory Microservice Engine (Mock Data Enabled)"
  });
});

// MongoDB Connection Attempt (with fail-soft to in-memory store)
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nalam_telemedicine";
mongoose.connect(MONGODB_URI)
  .then(() => console.log("✅ NALAM Connected to MongoDB Atlas/Local"))
  .catch((err) => {
    console.log("ℹ️ MongoDB connection optional - NALAM running on fast In-Memory mock data engine!");
  });

app.listen(PORT, () => {
  console.log(`🚀 NALAM Telemedicine Server running on http://localhost:${PORT}`);
});
