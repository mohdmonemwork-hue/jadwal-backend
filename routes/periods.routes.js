const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Period = require("../models/Period");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createPeriod = await Period.create({
      timeSheet: req.body.timeSheet,
      number: req.body.number,
      kind: req.body.kind,
      name: req.body.name,
      startTime: req.body.startTime,
      endTime: req.body.endTime,
    });

    res.status(201).json(createPeriod);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    if (req.query.timeSheet) {
      const getTimeSheetPeriods = await Period.find({
        timeSheet: req.query.timeSheet,
      }).sort({ number: 1 });

      res.status(200).json(getTimeSheetPeriods);
    } else {
      const getAllPeriods = await Period.find().sort({ number: 1 });

      res.status(200).json(getAllPeriods);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:periodId/edit", verifyToken, async (req, res) => {
  try {
    const updatePeriod = await Period.findByIdAndUpdate(
      req.params.periodId,
      {
        number: req.body.number,
        kind: req.body.kind,
        name: req.body.name,
        startTime: req.body.startTime,
        endTime: req.body.endTime,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updatePeriod);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:periodId/delete", verifyToken, async (req, res) => {
  try {
    const deletePeriod = await Period.findByIdAndDelete(req.params.periodId);

    res.status(200).json(deletePeriod);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
