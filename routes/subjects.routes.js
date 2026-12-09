const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Subject = require("../models/Subject");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createSubject = await Subject.create({
      name: req.body.name,
      color: req.body.color,
    });

    res.status(201).json(createSubject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const getAllSubjects = await Subject.find().sort({ name: 1 });

    res.status(200).json(getAllSubjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:subjectId/edit", verifyToken, async (req, res) => {
  try {
    const updateSubject = await Subject.findByIdAndUpdate(
      req.params.subjectId,
      {
        name: req.body.name,
        color: req.body.color,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateSubject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:subjectId/delete", verifyToken, async (req, res) => {
  try {
    const deleteSubject = await Subject.findByIdAndDelete(req.params.subjectId);

    res.status(200).json(deleteSubject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
