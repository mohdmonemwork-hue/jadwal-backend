const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Session = require("../models/Session");

// Create Session
router.post("/", verifyToken, async (req, res) => {
  try {
    const createSession = await Session.create({
      class: req.body.class,
      subject: req.body.subject,
      staff: req.body.staff,
      room: req.body.room,
      day: req.body.day,
      period: req.body.period,
    });

    res.status(201).json(createSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    if (req.query.class) {
      const getClassSessions = await Session.find({
        class: req.query.class,
      })
        .populate("class")
        .populate("subject")
        .populate("staff")
        .populate("room")
        .populate("period");

      res.status(200).json(getClassSessions);
    } else if (req.query.staff) {
      const getStaffSessions = await Session.find({
        staff: req.query.staff,
      })
        .populate("class")
        .populate("subject")
        .populate("staff")
        .populate("room")
        .populate("period");

      res.status(200).json(getStaffSessions);
    } else if (req.query.day) {
      const getDaySessions = await Session.find({
        day: req.query.day,
      })
        .populate("class")
        .populate("subject")
        .populate("staff")
        .populate("room")
        .populate("period");

      res.status(200).json(getDaySessions);
    } else {
      const getAllSessions = await Session.find()
        .populate("class")
        .populate("subject")
        .populate("staff")
        .populate("room")
        .populate("period");

      res.status(200).json(getAllSessions);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:sessionId/edit", verifyToken, async (req, res) => {
  try {
    const updateSession = await Session.findByIdAndUpdate(
      req.params.sessionId,
      {
        class: req.body.class,
        subject: req.body.subject,
        staff: req.body.staff,
        room: req.body.room,
        day: req.body.day,
        period: req.body.period,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:sessionId/delete", verifyToken, async (req, res) => {
  try {
    const deleteSession = await Session.findByIdAndDelete(req.params.sessionId);

    res.status(200).json(deleteSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
