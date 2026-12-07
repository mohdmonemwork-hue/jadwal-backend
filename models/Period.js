const mongoose = require("mongoose");

const periodSchema = new mongoose.Schema(
  {
    timeSheet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TimeSheet",
      required: true,
    },
    number: {
      type: Number,
      required: true,
    },
    kind: {
      type: String,
      required: true,
      enum: ["Class", "Break", "Homeroom"],
      default: "Class",
    },
    name: {
      type: String,
      trim: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Period = mongoose.model("Period", periodSchema);

module.exports = Period;
