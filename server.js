const mongoose = require("mongoose");
// connecting to mongodb
mongoose.connect("mongodb://127.0.0.1:27017/myResidence", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
  console.log("✅ Connected to MongoDB");
});
const accommodationSchema = new mongoose.Schema({
  name: String,
  type: String,
  forWho: String,
  rent: Number,
  location: String,
  ratings: [Number],
});

const Accommodation = mongoose.model("Accommodation", accommodationSchema);

const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");
app.use(cors());

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("My Residence backend is running 🚀");
});
app.post("/register", async (req, res) => {
  try {
    const newAccommodation = new Accommodation(req.body);
    await newAccommodation.save();
    res.send("✅ Data saved to MongoDB!");
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Failed to save data");
  }
});
// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
app.post("/find-pg", async (req, res) => {
  const { location, type } = req.body;

  let query = {};
  if (location) {
    query.location = { $regex: location, $options: "i" }; // case-insensitive search
  }
  if (type && type !== "all") {
    query.forWho = type; // exact match
  }

  try {
    const results = await Accommodation.find(query);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});