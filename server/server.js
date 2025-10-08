require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

const Volunteer = mongoose.model('Volunteer', {
  name: String,
  email: String,
  message: String,
});

app.get('/', (req, res) => {
  res.send('🚀 Server is running!');
});

app.post('/volunteer', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields (name, email, message) are required." });
  }

  try {
    await Volunteer.create({ name, email, message });
    res.status(200).json({ message: "Form submitted successfully." });
  } catch (error) {
    console.error("❌ Error saving volunteer:", error);
    res.status(500).json({ error: "Error saving data. Please try again later." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🌐 Server running at http://localhost:${PORT}`);
});
