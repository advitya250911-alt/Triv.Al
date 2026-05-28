const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const cron = require("node-cron");
require("dotenv").config();

const User = require("./models/User");
const Subject = require("./models/Subject");
const Quiz = require("./models/Quiz");
const Feedback = require("./models/Feedback");
const News = require("./models/News");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

function auth(req, res, next) {
  const tokenHeader = req.header("Authorization");
  if (!tokenHeader) {
    return res.status(401).json({ msg: "No token" });
  }

  const token = tokenHeader.startsWith("Bearer ")
    ? tokenHeader.split(" ")[1]
    : tokenHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
}

const blockedWords = ["hack", "weapon", "violence", "drugs"];

function safeAI(text) {
  return !blockedWords.some((word) => text.toLowerCase().includes(word));
}

app.post("/api/auth/signup", async (req, res) => {
  try {
    const {
      name,
      mobile,
      email,
      password,
      class: userClass,
      board,
      state,
      country
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: "Name, email and password are required." });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "User exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      mobile,
      email,
      password: hashed,
      class: userClass,
      board,
      state,
      country
    });

    await user.save();

    const token = jwt.sign(
      { user: { id: user._id } },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        class: user.class,
        board: user.board,
        state: user.state,
        country: user.country,
        totalScore: user.totalScore,
        fastestTime: user.fastestTime
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "Invalid Credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ msg: "Invalid Credentials" });
    }

    const token = jwt.sign(
      { user: { id: user._id } },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        class: user.class,
        board: user.board,
        state: user.state,
        country: user.country,
        totalScore: user.totalScore,
        fastestTime: user.fastestTime
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/api/subjects/:board/:class", async (req, res) => {
  try {
    const subjects = await Subject.find({
      board: req.params.board,
      class: req.params.class
    });
    res.json(subjects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/api/quizzes/:subject", async (req, res) => {
  try {
    const quizzes = await Quiz.find({ subject: req.params.subject });
    res.json(quizzes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/api/leaderboard/:board", async (req, res) => {
  try {
    const leaders = await User.find({ board: req.params.board })
      .sort({ totalScore: -1, fastestTime: 1 })
      .limit(10);
    res.json(leaders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.post("/api/feedback", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.json({ msg: "Feedback Saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/api/news/:board", async (req, res) => {
  try {
    const news = await News.find({ board: req.params.board });
    res.json(news);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.post("/api/doubt", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || !safeAI(question)) {
      return res.json({ answer: "Unsafe question blocked." });
    }
    res.json({ answer: "AI Answer Placeholder" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

cron.schedule("*/30 * * * *", async () => {
  console.log("Checking syllabus updates...");
});

app.get("/", (req, res) => {
  res.send("Triv.AI Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`);
});
