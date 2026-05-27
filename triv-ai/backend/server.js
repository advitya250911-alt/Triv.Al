const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const cors = require("cors");
require("dotenv").config();

const User = require("./models/User");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.post("/auth/signup", async (req, res) => {
  try {
    const { name, mobile, email, password, class: userClass, board, state, country, school } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      mobile,
      email,
      password: hashedPassword,
      class: userClass,
      board,
      state,
      country,
      school
    });

    await user.save();

    const safeUser = {
      id: user._id,
      name: user.name,
      mobile: user.mobile,
      email: user.email,
      class: user.class,
      board: user.board,
      state: user.state,
      country: user.country,
      school: user.school,
      score: user.score
    };

    res.json({ user: safeUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Signup failed. Please try again." });
  }
});

app.get("/", (req, res) => res.send("Triv.AI backend running"));

app.listen(process.env.PORT || 3000, () => console.log("Server started"));
