const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Duty = require("../models/Duty");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { period, room, day, staff } = req.body;
    const newDuty = await Duty.create({
      period: period,
      room: room,
      day: day,
      staff: staff,
    });
    return res.status(201).json(newDuty);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allDuties = await Duty.find()
      .populate("period")
      .populate("room")
      .populate("staff");
    return res.json(allDuties);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:dutyId", async (req, res) => {
  try {
    const foundDuty = await Duty.findById(req.params.dutyId)
      .populate("period")
      .populate("room")
      .populate("staff");

    if (!foundDuty) {
      return res.status(404).json({ message: "Duty not found" });
    }

    return res.json(foundDuty);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:dutyId/edit", verifyToken, async (req, res) => {
  try {
    const { period, room, day, staff } = req.body;
    const updatedDuty = await Duty.findByIdAndUpdate(
      req.params.dutyId,
      {
        period: period,
        room: room,
        day: day,
        staff: staff,
      },
      { new: true, runValidators: true },
    );

    if (!updatedDuty) {
      return res.status(404).json({ message: "Duty not found" });
    }

    return res.json(updatedDuty);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:dutyId/delete", verifyToken, async (req, res) => {
  try {
    const deletedDuty = await Duty.findByIdAndDelete(req.params.dutyId);

    if (!deletedDuty) {
      return res.status(404).json({ message: "Duty not found" });
    }

    return res.json(deletedDuty);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
