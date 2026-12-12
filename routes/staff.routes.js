const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Staff = require("../models/Staff");
const Session = require("../models/Session");
const Class = require("../models/Class");
const Duty = require("../models/Duty");
const Absence = require("../models/Absence");
const Cover = require("../models/Cover");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, email, subjects } = req.body;
    const newStaff = await Staff.create({
      name: name,
      email: email,
      subjects: subjects,
    });
    return res.status(201).json(newStaff);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allStaff = await Staff.find().populate("subjects").sort({ name: 1 });
    return res.json(allStaff);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:staffId", async (req, res) => {
  try {
    const foundStaff = await Staff.findById(req.params.staffId).populate(
      "subjects",
    );

    if (!foundStaff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    return res.json(foundStaff);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:staffId/edit", verifyToken, async (req, res) => {
  try {
    const { name, email, subjects } = req.body;
    const updatedStaff = await Staff.findByIdAndUpdate(
      req.params.staffId,
      {
        name: name,
        email: email,
        subjects: subjects,
      },
      { new: true, runValidators: true },
    );

    if (!updatedStaff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    return res.json(updatedStaff);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:staffId/delete", verifyToken, async (req, res) => {
  try {
    const usedInSession = await Session.findOne({
      staff: req.params.staffId,
    });
    const usedAsHomeroom = await Class.findOne({
      homeroomTeacher: req.params.staffId,
    });
    const usedInDuty = await Duty.findOne({
      staff: req.params.staffId,
    });
    const usedInAbsence = await Absence.findOne({
      staff: req.params.staffId,
    });
    const usedInCover = await Cover.findOne({
      substitute: req.params.staffId,
    });

    if (
      usedInSession ||
      usedAsHomeroom ||
      usedInDuty ||
      usedInAbsence ||
      usedInCover
    ) {
      return res.status(400).json({
        message:
          "This teacher still has lessons, a homeroom class, duties, absences or covers",
      });
    }

    const deletedStaff = await Staff.findByIdAndDelete(req.params.staffId);

    if (!deletedStaff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    return res.json(deletedStaff);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
