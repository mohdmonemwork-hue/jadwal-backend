const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const TimeSheet = require("../models/TimeSheet");
const Period = require("../models/Period");
const Class = require("../models/Class");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { name } = req.body;
    const newTimeSheet = await TimeSheet.create({
      name: name,
    });
    return res.status(201).json(newTimeSheet);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allTimeSheets = await TimeSheet.find().sort({ name: 1 });
    return res.json(allTimeSheets);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:timeSheetId", async (req, res) => {
  try {
    const foundTimeSheet = await TimeSheet.findById(req.params.timeSheetId);

    if (!foundTimeSheet) {
      return res.status(404).json({ message: "Time sheet not found" });
    }

    return res.json(foundTimeSheet);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:timeSheetId/edit", verifyToken, async (req, res) => {
  try {
    const { name } = req.body;
    const updatedTimeSheet = await TimeSheet.findByIdAndUpdate(
      req.params.timeSheetId,
      {
        name: name,
      },
      { new: true, runValidators: true },
    );

    if (!updatedTimeSheet) {
      return res.status(404).json({ message: "Time sheet not found" });
    }

    return res.json(updatedTimeSheet);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:timeSheetId/delete", verifyToken, async (req, res) => {
  try {
    const usedByClass = await Class.findOne({
      timeSheet: req.params.timeSheetId,
    });

    if (usedByClass) {
      return res.status(400).json({
        message: "This time sheet is still used by a class",
      });
    }

    const deletedTimeSheet = await TimeSheet.findByIdAndDelete(
      req.params.timeSheetId,
    );

    if (!deletedTimeSheet) {
      return res.status(404).json({ message: "Time sheet not found" });
    }

    await Period.deleteMany({ timeSheet: req.params.timeSheetId });
    return res.json(deletedTimeSheet);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
