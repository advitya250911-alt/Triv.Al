const mongoose = require("mongoose");

const SubjectSchema = new mongoose.Schema({
  name: String,
  board: String,
  class: String,
  books: [String],
  papers: [String],
  summaries: [String],
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Subject", SubjectSchema);
