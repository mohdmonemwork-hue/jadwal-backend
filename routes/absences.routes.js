const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Absence = require("../models/Absence");
const Cover = require("../models/Cover");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createAbsence = await Absence.create({
      staff: req.body.staff,
      date: req.body.date,
    });

    res.status(201).json(createAbsence);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    if (req.query.date) {
      const getDayAbsences = await Absence.find({
        date: req.query.date,
      }).populate("staff");

      res.status(200).json(getDayAbsences);
    } else {
      const getAllAbsences = await Absence.find().populate("staff");

      res.status(200).json(getAllAbsences);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:absenceId/delete", verifyToken, async (req, res) => {
  try {
    await Cover.deleteMany({ absence: req.params.absenceId });
    const deleteAbsence = await Absence.findByIdAndDelete(req.params.absenceId);

    res.status(200).json(deleteAbsence);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
