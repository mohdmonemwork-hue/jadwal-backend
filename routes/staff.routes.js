const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Staff = require("../models/Staff");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createStaff = await Staff.create({
      name: req.body.name,
      email: req.body.email,
      subjects: req.body.subjects,
    });

    res.status(201).json(createStaff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    if (req.query.subject) {
      const getSubjectStaff = await Staff.find({
        subjects: req.query.subject,
      })
        .populate("subjects")
        .sort({ name: 1 });

      res.status(200).json(getSubjectStaff);
    } else {
      const getAllStaff = await Staff.find()
        .populate("subjects")
        .sort({ name: 1 });

      res.status(200).json(getAllStaff);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:staffId", async (req, res) => {
  try {
    const getStaffById = await Staff.findById(req.params.staffId).populate(
      "subjects",
    );

    res.status(200).json(getStaffById);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:staffId/edit", verifyToken, async (req, res) => {
  try {
    const updateStaff = await Staff.findByIdAndUpdate(
      req.params.staffId,
      {
        name: req.body.name,
        email: req.body.email,
        subjects: req.body.subjects,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateStaff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:staffId/delete", verifyToken, async (req, res) => {
  try {
    const deleteStaff = await Staff.findByIdAndDelete(req.params.staffId);

    res.status(200).json(deleteStaff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
