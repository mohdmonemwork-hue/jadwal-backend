const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    color: {
      type: String,
    },
  },
  { timestamps: true },
);

const Subject = mongoose.model("Subject", subjectSchema);

module.exports = Subject;
