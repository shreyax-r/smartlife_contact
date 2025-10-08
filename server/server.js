// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/smartlife', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define a schema and model
const Volunteer = mongoose.model('Volunteer', {
  name: String,
  email: String,
  message: String,
});

// API route to save data
app.post('/volunteer', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    await Volunteer.create({ name, email, message });
    res.status(200).send("Form submitted successfully.");
  } catch (error) {
    res.status(500).send("Error saving data.");
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
