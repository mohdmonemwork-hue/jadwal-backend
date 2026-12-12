const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Class = require("../models/Class");
const Room = require("../models/Room");
const TimeSheet = require("../models/TimeSheet");
const Session = require("../models/Session");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, homeRoom, homeroomTeacher, timeSheet } = req.body;
    const foundRoom = await Room.findById(homeRoom);
    const foundTimeSheet = await TimeSheet.findById(timeSheet);

    if (!foundRoom) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (!foundTimeSheet) {
      return res.status(404).json({ message: "Time sheet not found" });
    }

    const newClass = await Class.create({
      name: name,
      homeRoom: homeRoom,
      homeroomTeacher: homeroomTeacher,
      timeSheet: timeSheet,
    });
    return res.status(201).json(newClass);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allClasses = await Class.find()
      .populate("homeRoom")
      .populate("homeroomTeacher")
      .populate("timeSheet")
      .sort({ name: 1 });
    return res.json(allClasses);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:classId", async (req, res) => {
  try {
    const foundClass = await Class.findById(req.params.classId)
      .populate("homeRoom")
      .populate("homeroomTeacher")
      .populate("timeSheet");

    if (!foundClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    return res.json(foundClass);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:classId/edit", verifyToken, async (req, res) => {
  try {
    const { name, homeRoom, homeroomTeacher, timeSheet } = req.body;
    const updatedClass = await Class.findByIdAndUpdate(
      req.params.classId,
      {
        name: name,
        homeRoom: homeRoom,
        homeroomTeacher: homeroomTeacher,
        timeSheet: timeSheet,
      },
      { new: true, runValidators: true },
    );

    if (!updatedClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    return res.json(updatedClass);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:classId/delete", verifyToken, async (req, res) => {
  try {
    const usedInSession = await Session.findOne({
      class: req.params.classId,
    });

    if (usedInSession) {
      return res.status(400).json({
        message: "This class still has lessons in the timetable",
      });
    }

    const deletedClass = await Class.findByIdAndDelete(req.params.classId);

    if (!deletedClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    return res.json(deletedClass);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
