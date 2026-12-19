require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const helmet = require("helmet");
const cors = require("cors"); // Added to connect to the Client
const { body, validationResult } = require("express-validator");
const Employee = require("./models/Employee");

const User = require("./models/User");
const authenticateToken = require("./middleware/authenticateToken");
const errorHandler = require("./middleware/errorHandler");
const requireAdmin = require("./middleware/requireAdmin");

const app = express();
const PORT = process.env.PORT || 3000;

// Added to connect to the Client
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  }),
);

app.use(helmet());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mongooseCourseDemo",
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

//Put Mongoos Crud Methods here
//Test connection to MongoDB
app.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.send(
      "WebD 172 Final Project, Employee Administration Module for the Program Integrity Project",
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Employees module ====================================================
app.use("/api/employees", authenticateToken);

// Get all employees
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Get a single employee by ID
app.get("/api/employees/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Create a new employee
app.post("/api/employees", requireAdmin, async (req, res) => {
  try {
    const employee = await Employee.create({
      name: req.body.name,
      department: req.body.department,
      position: req.body.position,
      salary: req.body.salary,
      hireDate: req.body.hireDate,
      disabled: req.body.disabled,
    });
    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Patch an employee by ID -- Enables and disables an employee by ID
app.patch("/api/employees/:id", requireAdmin, async (req, res) => {
  try {
    if (typeof req.body.disabled !== "boolean") {
      return res.status(400).json({
        message: "disabled must be true or false",
      });
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      { $set: { disabled: req.body.disabled } },
      { new: true, runValidators: true },
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.json(updatedEmployee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//Update an employee by ID
app.put("/api/employees/:id", requireAdmin, async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        department: req.body.department,
        position: req.body.position,
        salary: req.body.salary,
        hireDate: req.body.hireDate,
        disabled: req.body.disabled,
      },
      { new: true, runValidators: true },
    );
    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(updatedEmployee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//Delete an employee by ID
app.delete("/api/employees/:id", requireAdmin, async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json({
      message: "Employee deleted successfully",
      employee: deletedEmployee,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Authentication module ==========================================
// REGISTER
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required.",
      });
    }

    // Reserve the administrator email
    if (String(email).trim().toLowerCase() === "admin@email.com") {
      return res.status(403).json({
        message: "This email is reserved.",
      });
    }
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Unable to register user.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Unable to register user.",
    });
  }
});

// LOGIN
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }
    //Token generation
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    res.json({
      message: "Login successful",
      token: token,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Unable to log in.",
    });
  }
});

app.get("/api/profile", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Unable to fetch user profile.",
    });
  }
});

const server = express();

server.use(process.env.APP_BASE_PATH || "/", app);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
