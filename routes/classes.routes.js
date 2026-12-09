const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Class = require("../models/Class");
const Session = require("../models/Session");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createClass = await Class.create({
      name: req.body.name,
      homeRoom: req.body.homeRoom,
      homeroomTeacher: req.body.homeroomTeacher,
      timeSheet: req.body.timeSheet,
    });

    res.status(201).json(createClass);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const getAllClasses = await Class.find()
      .populate("homeRoom")
      .populate("homeroomTeacher")
      .populate("timeSheet")
      .sort({ name: 1 });

    res.status(200).json(getAllClasses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:classId", async (req, res) => {
  try {
    const getClassById = await Class.findById(req.params.classId)
      .populate("homeRoom")
      .populate("homeroomTeacher")
      .populate("timeSheet");

    res.status(200).json(getClassById);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:classId/edit", verifyToken, async (req, res) => {
  try {
    const updateClass = await Class.findByIdAndUpdate(
      req.params.classId,
      {
        name: req.body.name,
        homeRoom: req.body.homeRoom,
        homeroomTeacher: req.body.homeroomTeacher,
        timeSheet: req.body.timeSheet,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateClass);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:classId/delete", verifyToken, async (req, res) => {
  try {
    await Session.deleteMany({ class: req.params.classId });
    const deleteClass = await Class.findByIdAndDelete(req.params.classId);

    res.status(200).json(deleteClass);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
