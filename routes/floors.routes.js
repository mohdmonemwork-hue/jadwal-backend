const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Floor = require("../models/Floor");
const Room = require("../models/Room");

// Create Floor
router.post("/", verifyToken, async (req, res) => {
  try {
    const createFloor = await Floor.create({
      name: req.body.name,
      order: req.body.order,
    });

    res.status(201).json(createFloor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Floors
router.get("/", async (req, res) => {
  try {
    const getAllFloors = await Floor.find().sort({ order: 1 });

    res.status(200).json(getAllFloors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Floor
router.put("/:floorId/edit", verifyToken, async (req, res) => {
  try {
    const updateFloor = await Floor.findByIdAndUpdate(
      req.params.floorId,
      {
        name: req.body.name,
        order: req.body.order,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateFloor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Floor (and all its rooms)
router.delete("/:floorId/delete", verifyToken, async (req, res) => {
  try {
    await Room.deleteMany({ floor: req.params.floorId });
    const deleteFloor = await Floor.findByIdAndDelete(req.params.floorId);

    res.status(200).json(deleteFloor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
