const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Duty = require("../models/Duty");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createDuty = await Duty.create({
      period: req.body.period,
      room: req.body.room,
      day: req.body.day,
      staff: req.body.staff,
    });

    res.status(201).json(createDuty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    if (req.query.day) {
      const getDayDuties = await Duty.find({
        day: req.query.day,
      })
        .populate("period")
        .populate("room")
        .populate("staff");

      res.status(200).json(getDayDuties);
    } else {
      const getAllDuties = await Duty.find()
        .populate("period")
        .populate("room")
        .populate("staff");

      res.status(200).json(getAllDuties);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:dutyId/edit", verifyToken, async (req, res) => {
  try {
    const updateDuty = await Duty.findByIdAndUpdate(
      req.params.dutyId,
      {
        period: req.body.period,
        room: req.body.room,
        day: req.body.day,
        staff: req.body.staff,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateDuty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:dutyId/delete", verifyToken, async (req, res) => {
  try {
    const deleteDuty = await Duty.findByIdAndDelete(req.params.dutyId);

    res.status(200).json(deleteDuty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
