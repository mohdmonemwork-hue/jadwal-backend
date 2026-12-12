const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Session = require("../models/Session");
const Cover = require("../models/Cover");

router.post("/", verifyToken, async (req, res) => {
  try {
    const newSession = await Session.create({
      class: req.body.class,
      subject: req.body.subject,
      staff: req.body.staff,
      room: req.body.room,
      day: req.body.day,
      period: req.body.period,
    });
    return res.status(201).json(newSession);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allSessions = await Session.find()
      .populate("class")
      .populate("subject")
      .populate("staff")
      .populate("room")
      .populate("period");
    return res.json(allSessions);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:sessionId", async (req, res) => {
  try {
    const foundSession = await Session.findById(req.params.sessionId)
      .populate("class")
      .populate("subject")
      .populate("staff")
      .populate("room")
      .populate("period");

    if (!foundSession) {
      return res.status(404).json({ message: "Session not found" });
    }

    return res.json(foundSession);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:sessionId/edit", verifyToken, async (req, res) => {
  try {
    const updatedSession = await Session.findByIdAndUpdate(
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

    if (!updatedSession) {
      return res.status(404).json({ message: "Session not found" });
    }

    return res.json(updatedSession);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:sessionId/delete", verifyToken, async (req, res) => {
  try {
    const usedInCover = await Cover.findOne({
      session: req.params.sessionId,
    });

    if (usedInCover) {
      return res.status(400).json({ message: "This lesson still has a cover" });
    }

    const deletedSession = await Session.findByIdAndDelete(
      req.params.sessionId,
    );

    if (!deletedSession) {
      return res.status(404).json({ message: "Session not found" });
    }

    return res.json(deletedSession);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
