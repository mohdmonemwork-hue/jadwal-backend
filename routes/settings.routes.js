const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Setting = require("../models/Setting");
const Room = require("../models/Room");

// Get Settings
router.get("/", async (req, res) => {
  try {
    let getSettings = await Setting.findOne();

    if (!getSettings) {
      getSettings = await Setting.create({});
    }

    res.status(200).json(getSettings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Settings (building size)
router.put("/edit", verifyToken, async (req, res) => {
  try {
    let updateSettings = await Setting.findOne();

    if (!updateSettings) {
      updateSettings = await Setting.create({});
    }

    const newWidth = Number(req.body.buildingWidth);
    const newHeight = Number(req.body.buildingHeight);

    const shiftX = (newWidth - updateSettings.buildingWidth) / 2;
    const shiftY = (newHeight - updateSettings.buildingHeight) / 2;

    const allRooms = await Room.find();

    for (const oneRoom of allRooms) {
      const newX = oneRoom.x + shiftX;
      const newY = oneRoom.y + shiftY;

      const isOutside =
        newX < 0 ||
        newY < 0 ||
        newX + oneRoom.width > newWidth ||
        newY + oneRoom.height > newHeight;

      if (isOutside) {
        return res.status(400).json({
          error: `Too small: "${oneRoom.name}" would end up outside the building.`,
        });
      }
    }

    await Room.updateMany({}, { $inc: { x: shiftX, y: shiftY } });

    updateSettings.buildingWidth = newWidth;
    updateSettings.buildingHeight = newHeight;
    await updateSettings.save();

    res.status(200).json(updateSettings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
