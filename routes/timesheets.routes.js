const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const TimeSheet = require("../models/TimeSheet");
const Period = require("../models/Period");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createTimeSheet = await TimeSheet.create({
      name: req.body.name,
    });

    res.status(201).json(createTimeSheet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const getAllTimeSheets = await TimeSheet.find().sort({ name: 1 });

    res.status(200).json(getAllTimeSheets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:timeSheetId/edit", verifyToken, async (req, res) => {
  try {
    const updateTimeSheet = await TimeSheet.findByIdAndUpdate(
      req.params.timeSheetId,
      {
        name: req.body.name,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateTimeSheet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:timeSheetId/delete", verifyToken, async (req, res) => {
  try {
    await Period.deleteMany({ timeSheet: req.params.timeSheetId });
    const deleteTimeSheet = await TimeSheet.findByIdAndDelete(
      req.params.timeSheetId,
    );

    res.status(200).json(deleteTimeSheet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
