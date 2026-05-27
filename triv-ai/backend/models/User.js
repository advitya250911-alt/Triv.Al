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
  school: String,
  score: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", userSchema);
