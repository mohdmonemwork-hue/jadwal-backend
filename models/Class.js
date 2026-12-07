const mongoose = require("mongoose");

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    homeRoom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },
    homeroomTeacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
    },
    timeSheet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TimeSheet",
      required: true,
    },
  },
  { timestamps: true },
);

const Class = mongoose.model("Class", classSchema);

module.exports = Class;
