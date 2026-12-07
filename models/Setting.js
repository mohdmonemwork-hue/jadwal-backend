const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    buildingWidth: {
      type: Number,
      required: true,
    },
    buildingHeight: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const Setting = mongoose.model("Setting", settingSchema);

module.exports = Setting;
