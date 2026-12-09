const mongoose = require("mongoose");

const absenceSchema = new mongoose.Schema(
  {
    staff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Absence = mongoose.model("Absence", absenceSchema);

module.exports = Absence;
