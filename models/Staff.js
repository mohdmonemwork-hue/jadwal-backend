const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    subjects: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "Subject",
      default: [],
    },
  },
  { timestamps: true },
);

const Staff = mongoose.model("Staff", staffSchema);

module.exports = Staff;
