const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const Cover = require("../models/Cover");
const Absence = require("../models/Absence");
const Session = require("../models/Session");
const Staff = require("../models/Staff");

router.post("/", verifyToken, async (req, res) => {
  try {
    const { absence, session, substitute } = req.body;
    const foundAbsence = await Absence.findById(absence);
    const foundSession = await Session.findById(session);
    const foundStaff = await Staff.findById(substitute);

    if (!foundAbsence) {
      return res.status(404).json({ message: "Absence not found" });
    }

    if (!foundSession) {
      return res.status(404).json({ message: "Session not found" });
    }

    if (!foundStaff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    const foundCover = await Cover.findOne({
      absence: absence,
      session: session,
    });

    if (foundCover) {
      return res
        .status(400)
        .json({ message: "This lesson already has a cover" });
    }

    const newCover = await Cover.create({
      absence: absence,
      session: session,
      substitute: substitute,
    });
    return res.status(201).json(newCover);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allCovers = await Cover.find()
      .populate("absence")
      .populate("session")
      .populate("substitute");
    return res.json(allCovers);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.get("/:coverId", async (req, res) => {
  try {
    const foundCover = await Cover.findById(req.params.coverId)
      .populate("absence")
      .populate("session")
      .populate("substitute");

    if (!foundCover) {
      return res.status(404).json({ message: "Cover not found" });
    }

    return res.json(foundCover);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.put("/:coverId/edit", verifyToken, async (req, res) => {
  try {
    const { absence, session, substitute } = req.body;
    const updatedCover = await Cover.findByIdAndUpdate(
      req.params.coverId,
      {
        absence: absence,
        session: session,
        substitute: substitute,
      },
      { new: true, runValidators: true },
    );

    if (!updatedCover) {
      return res.status(404).json({ message: "Cover not found" });
    }

    return res.json(updatedCover);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:coverId/delete", verifyToken, async (req, res) => {
  try {
    const deletedCover = await Cover.findByIdAndDelete(req.params.coverId);

    if (!deletedCover) {
      return res.status(404).json({ message: "Cover not found" });
    }

    return res.json(deletedCover);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
