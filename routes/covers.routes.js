const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Cover = require("../models/Cover");
const Absence = require("../models/Absence");
const Session = require("../models/Session");
const Staff = require("../models/Staff");

router.post("/", verifyToken, async (req, res) => {
  try {
    const createCover = await Cover.create({
      absence: req.body.absence,
      session: req.body.session,
      substitute: req.body.substitute,
    });

    res.status(201).json(createCover);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    if (req.query.absence) {
      const getAbsenceCovers = await Cover.find({
        absence: req.query.absence,
      })
        .populate("absence")
        .populate("session")
        .populate("substitute");

      res.status(200).json(getAbsenceCovers);
    } else {
      const getAllCovers = await Cover.find()
        .populate("absence")
        .populate("session")
        .populate("substitute");

      res.status(200).json(getAllCovers);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/free-staff", verifyToken, async (req, res) => {
  try {
    const oneSession = await Session.findById(req.query.session);
    const oneAbsence = await Absence.findById(req.query.absence);

    const sameTimeSessions = await Session.find({
      day: oneSession.day,
      period: oneSession.period,
    });

    const sameDayAbsences = await Absence.find({
      date: oneAbsence.date,
    });

    const sameDayCovers = await Cover.find()
      .populate("absence")
      .populate("session");

    const allStaff = await Staff.find().sort({ name: 1 });
    const freeStaff = [];

    for (const oneStaff of allStaff) {
      let isFree = true;

      for (const oneLesson of sameTimeSessions) {
        if (oneLesson.staff.equals(oneStaff._id)) {
          isFree = false;
        }
      }

      for (const dayAbsence of sameDayAbsences) {
        if (dayAbsence.staff.equals(oneStaff._id)) {
          isFree = false;
        }
      }

      for (const oneCover of sameDayCovers) {
        if (
          oneCover.absence.date === oneAbsence.date &&
          oneCover.session.period.equals(oneSession.period) &&
          oneCover.substitute.equals(oneStaff._id)
        ) {
          isFree = false;
        }
      }

      if (isFree) {
        freeStaff.push(oneStaff);
      }
    }

    res.status(200).json(freeStaff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:coverId/edit", verifyToken, async (req, res) => {
  try {
    const updateCover = await Cover.findByIdAndUpdate(
      req.params.coverId,
      {
        substitute: req.body.substitute,
      },
      { new: true, runValidators: true },
    );

    res.status(200).json(updateCover);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:coverId/delete", verifyToken, async (req, res) => {
  try {
    const deleteCover = await Cover.findByIdAndDelete(req.params.coverId);

    res.status(200).json(deleteCover);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
