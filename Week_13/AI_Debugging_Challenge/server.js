require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const { body, validationResult } = require("express-validator");
const Course = require("./models/Course");
const requestLogger = require("./middleware/requestLogger");

const app = express();
const PORT = process.env.PORT || 3000;

mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/aiDebugChallenge",
  )
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log("MongoDB connection error:", error));

app.get("/", (req, res) => {
  res.send("WEBD 172 AI Debugging Challenge");
});

// Intentional problem: middleware placement
app.use(requestLogger);
app.use(express.json());

app.get("/api/courses", async (req, res) => {
  try {
    // Intentional problem: asynchronous code -- the error was in syntax, it was missing the await keyword before Course.find()
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: "Unable to load courses" });
  }
});

app.get("/api/courses/:id", async (req, res) => {
  try {
    // Intentional problem: Mongoose query choice. The error was in syntax, it was missing the await keyword before Course.find() should be findById() instead of find() to get a single course by ID no curly braces.
    const course = await Course.findById(req.params.id);
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: "Unable to load course" });
  }
});

app.get("/api/course/:title", async (req, res) => {
  try {
    // Intentional problem: route parameter -- The error was in the parameter name, it should be req.params.title instead of req.params.courseName.
    const course = await Course.findOne({
      title: req.params.title,
    });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: "Unable to find course" });
  }
});

app.post(
  "/api/courses",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),

    // Intended requirement is 1 through 6 units. - This route works, however, the max units shold be 6 not 9. I am not showing error either way because the route works and the user can still create a course with 7, 8, or 9 units. The error is in the max value of the validation rule.
    body("units")
      .isInt({ min: 1, max: 6 })
      .withMessage("Units must be between 1 and 6"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          errors: errors.array(),
        });
      }

      const course = await Course.create({
        title: req.body.title,
        description: req.body.description,
        units: req.body.units,
      });

      res.status(201).json(course);
    } catch (error) {
      res.status(500).json({
        message: "Unable to create course",
      });
    }
  },
);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
