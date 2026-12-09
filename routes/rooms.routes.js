const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Room = require("../models/Room");

// Create Room
router.post("/", verifyToken, async (req, res) => {
  try {
    const createRoom = await Room.create({
      name: req.body.name,
      floor: req.body.floor,
      type: req.body.type,
      x: req.body.x,
      y: req.body.y,
      width: req.body.width,
      height: req.body.height,
      rotation: req.body.rotation,
      verticalArm: req.body.verticalArm,
      horizontalArm: req.body.horizontalArm,
    });

    res.status(201).json(createRoom);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Rooms
router.get("/", async (req, res) => {
  try {
    const getAllRooms = await Room.find();

    res.status(200).json(getAllRooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Room by ID
router.get("/:roomId", async (req, res) => {
  try {
    const getRoomById = await Room.findById(req.params.roomId);

    res.status(200).json(getRoomById);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Room
router.put("/:roomId/edit", verifyToken, async (req, res) => {
  try {
    const updateRoom = await Room.findByIdAndUpdate(
      req.params.roomId,
      {
        name: req.body.name,
        x: req.body.x,
        y: req.body.y,
        width: req.body.width,
        height: req.body.height,
        rotation: req.body.rotation,
        verticalArm: req.body.verticalArm,
        horizontalArm: req.body.horizontalArm,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateRoom);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Room
router.delete("/:roomId/delete", verifyToken, async (req, res) => {
  try {
    const deleteRoom = await Room.findByIdAndDelete(req.params.roomId);

    res.status(200).json(deleteRoom);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
