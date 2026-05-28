const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  email: { type: String, unique: true },
  password: String,
  class: String,
  board: String,
  state: String,
  country: String,
  totalScore: { type: Number, default: 0 },
  fastestTime: { type: Number, default: 999999 }
});

module.exports = mongoose.model("User", userSchema);
