const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Period = require("../models/Period");
const TimeSheet = require("../models/TimeSheet");
const Session = require("../models/Session");
const Duty = require("../models/Duty");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { timeSheet, number, kind, name, startTime, endTime } = req.body;
    const foundTimeSheet = await TimeSheet.findById(timeSheet);

    if (!foundTimeSheet) {
      return res.status(404).json({ message: "Time sheet not found" });
    }

    const newPeriod = await Period.create({
      timeSheet: timeSheet,
      number: number,
      kind: kind,
      name: name,
      startTime: startTime,
      endTime: endTime,
    });
    return res.status(201).json(newPeriod);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allPeriods = await Period.find().sort({ number: 1 });
    return res.json(allPeriods);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:periodId", async (req, res) => {
  try {
    const foundPeriod = await Period.findById(req.params.periodId).populate(
      "timeSheet",
    );

    if (!foundPeriod) {
      return res.status(404).json({ message: "Period not found" });
    }

    return res.json(foundPeriod);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:periodId/edit", verifyToken, async (req, res) => {
  try {
    const { number, kind, name, startTime, endTime } = req.body;
    const updatedPeriod = await Period.findByIdAndUpdate(
      req.params.periodId,
      {
        number: number,
        kind: kind,
        name: name,
        startTime: startTime,
        endTime: endTime,
      },
      { new: true, runValidators: true },
    );

    if (!updatedPeriod) {
      return res.status(404).json({ message: "Period not found" });
    }

    return res.json(updatedPeriod);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:periodId/delete", verifyToken, async (req, res) => {
  try {
    const usedInSession = await Session.findOne({
      period: req.params.periodId,
    });
    const usedInDuty = await Duty.findOne({
      period: req.params.periodId,
    });

    if (usedInSession || usedInDuty) {
      return res.status(400).json({
        message: "This period is still used in the timetable or by a duty",
      });
    }

    const deletedPeriod = await Period.findByIdAndDelete(req.params.periodId);

    if (!deletedPeriod) {
      return res.status(404).json({ message: "Period not found" });
    }

    return res.json(deletedPeriod);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
