const mongoose = require("mongoose");

const NewsSchema = new mongoose.Schema({
  board: String,
  title: String,
  link: String,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("News", NewsSchema);
