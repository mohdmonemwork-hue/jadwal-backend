const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Absence = require("../models/Absence");
const Staff = require("../models/Staff");
const Cover = require("../models/Cover");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { staff, date } = req.body;
    const foundStaff = await Staff.findById(staff);

    if (!foundStaff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    const foundAbsence = await Absence.findOne({
      staff: staff,
      date: date,
    });

    if (foundAbsence) {
      return res
        .status(400)
        .json({ message: "This teacher is already absent on this date" });
    }

    const newAbsence = await Absence.create({
      staff: staff,
      date: date,
    });
    return res.status(201).json(newAbsence);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allAbsences = await Absence.find().populate("staff");
    return res.json(allAbsences);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:absenceId", async (req, res) => {
  try {
    const foundAbsence = await Absence.findById(req.params.absenceId).populate(
      "staff",
    );

    if (!foundAbsence) {
      return res.status(404).json({ message: "Absence not found" });
    }

    return res.json(foundAbsence);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:absenceId/edit", verifyToken, async (req, res) => {
  try {
    const { staff, date } = req.body;
    const updatedAbsence = await Absence.findByIdAndUpdate(
      req.params.absenceId,
      {
        staff: staff,
        date: date,
      },
      { new: true, runValidators: true },
    );

    if (!updatedAbsence) {
      return res.status(404).json({ message: "Absence not found" });
    }

    return res.json(updatedAbsence);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:absenceId/delete", verifyToken, async (req, res) => {
  try {
    const deletedAbsence = await Absence.findByIdAndDelete(
      req.params.absenceId,
    );

    if (!deletedAbsence) {
      return res.status(404).json({ message: "Absence not found" });
    }

    await Cover.deleteMany({ absence: req.params.absenceId });
    return res.json(deletedAbsence);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
