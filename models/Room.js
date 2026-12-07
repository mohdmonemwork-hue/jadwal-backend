const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    floor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Floor",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["rectangle", "square", "circle", "L"],
    },
    roomType: {
      type: String,
      enum: ["Classroom", "Lab", "Office", "Hall", "Assembly Area", "Other"],
      default: "Classroom",
    },
    roomTypeOther: {
      type: String,
      trim: true,
    },
    x: {
      type: Number,
      required: true,
    },
    y: {
      type: Number,
      required: true,
    },
    width: {
      type: Number,
      required: true,
    },
    height: {
      type: Number,
      required: true,
    },
    rotation: {
      type: Number,
      enum: [0, 90, 180, 270],
      default: 0,
    },
    verticalArm: {
      type: Number,
    },
    horizontalArm: {
      type: Number,
    },
  },
  { timestamps: true },
);

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;
