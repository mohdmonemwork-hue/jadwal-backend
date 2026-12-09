const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    buildingWidth: {
      type: Number,
      required: true,
      min: 1,
      default: 6000,
    },
    buildingHeight: {
      type: Number,
      required: true,
      min: 1,
      default: 4000,
    },
  },
  { timestamps: true },
);

const Setting = mongoose.model("Setting", settingSchema);

module.exports = Setting;
