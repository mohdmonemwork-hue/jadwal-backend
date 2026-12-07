const mongoose = require("mongoose");

const dutySchema = new mongoose.Schema(
  {
    period: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Period",
      required: true,
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },
    day: {
      type: String,
      required: true,
      enum: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    },
    staff: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "Staff",
      default: [],
    },
  },
  { timestamps: true },
);

const Duty = mongoose.model("Duty", dutySchema);

module.exports = Duty;
