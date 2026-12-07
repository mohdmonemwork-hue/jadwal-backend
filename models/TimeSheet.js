const mongoose = require("mongoose");

const timeSheetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  { timestamps: true },
);

const TimeSheet = mongoose.model("TimeSheet", timeSheetSchema);

module.exports = TimeSheet;
