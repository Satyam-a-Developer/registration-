const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(bodyParser.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// store data temporarily
let registrations = [];

// POST API
app.post("/register", (req, res) => {
  const { name, event } = req.body;

  if (!name || !event) {
    return res.status(400).json({ message: "All fields required" });
  }

  registrations.push({ name, event });

  res.json({ message: "Registration Successful!" });
});

// GET API (optional)
app.get("/data", (req, res) => {
  res.json(registrations);
});

// start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
