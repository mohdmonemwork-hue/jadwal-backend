const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Subject = require("../models/Subject");
const Staff = require("../models/Staff");
const Session = require("../models/Session");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, color } = req.body;
    const newSubject = await Subject.create({
      name: name,
      color: color,
    });
    return res.status(201).json(newSubject);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allSubjects = await Subject.find().sort({ name: 1 });
    return res.json(allSubjects);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:subjectId", async (req, res) => {
  try {
    const foundSubject = await Subject.findById(req.params.subjectId);
    if (!foundSubject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    return res.json(foundSubject);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:subjectId/edit", verifyToken, async (req, res) => {
  try {
    const { name, color } = req.body;

    const updatedSubject = await Subject.findByIdAndUpdate(
      req.params.subjectId,
      {
        name: name,
        color: color,
      },
      { new: true, runValidators: true },
    );

    if (!updatedSubject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    return res.json(updatedSubject);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:subjectId/delete", verifyToken, async (req, res) => {
  try {
    const usedInSession = await Session.findOne({
      subject: req.params.subjectId,
    });

    const usedByStaff = await Staff.findOne({
      subjects: req.params.subjectId,
    });

    if (usedInSession || usedByStaff) {
      return res.status(400).json({
        message: "This subject is still used in the timetable or by a teacher",
      });
    }

    const deletedSubject = await Subject.findByIdAndDelete(
      req.params.subjectId,
    );

    if (!deletedSubject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    return res.json(deletedSubject);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
