const mongoose = require("mongoose");

const coverSchema = new mongoose.Schema(
  {
    absence: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Absence",
      required: true,
    },
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
    },
    substitute: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
      required: true,
    },
  },
  { timestamps: true },
);

const Cover = mongoose.model("Cover", coverSchema);

module.exports = Cover;
