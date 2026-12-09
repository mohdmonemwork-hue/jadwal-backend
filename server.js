// imports
const connectToDB = require("./config/db.js");
const express = require("express"); //importing express package
const app = express(); // creates a express application
const dotenv = require("dotenv").config(); //this allows me to use my .env values in this file
const morgan = require("morgan");
const cors = require("cors");

// Routes Import
const authRoutes = require("./routes/auth.routes");
const floorRoutes = require("./routes/floors.routes");
const roomRoutes = require("./routes/rooms.routes");
const settingRoutes = require("./routes/settings.routes");
const subjectRoutes = require("./routes/subjects.routes");
const timeSheetRoutes = require("./routes/timesheets.routes");
const periodRoutes = require("./routes/periods.routes");
const staffRoutes = require("./routes/staff.routes");
const classRoutes = require("./routes/classes.routes");
const sessionRoutes = require("./routes/sessions.routes");
const dutyRoutes = require("./routes/duties.routes");
const absenceRoutes = require("./routes/absences.routes");
const coverRoutes = require("./routes/covers.routes");

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/auth", authRoutes);
app.use("/floors", floorRoutes);
app.use("/rooms", roomRoutes);
app.use("/settings", settingRoutes);
app.use("/subjects", subjectRoutes);
app.use("/timesheets", timeSheetRoutes);
app.use("/periods", periodRoutes);
app.use("/staff", staffRoutes);
app.use("/classes", classRoutes);
app.use("/sessions", sessionRoutes);
app.use("/duties", dutyRoutes);
app.use("/absences", absenceRoutes);
app.use("/covers", coverRoutes);

// connect to database and listen on Port 3000
async function startServer() {
  const PORT = process.env.PORT || 3000;
  await connectToDB();

  app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
  });
}
startServer();
