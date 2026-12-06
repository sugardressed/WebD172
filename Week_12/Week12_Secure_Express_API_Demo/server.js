require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const helmet = require("helmet");
const cors = require("cors");
const { body, validationResult } = require("express-validator");

const User = require("./models/User");
const authenticateToken = require("./middleware/authenticateToken");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 3000;

const corsOptions = {
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
};

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

mongoose
    .connect("mongodb://127.0.0.1:27017/mongooseCourseDemo")
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.log("MongoDB connection error:", error));

app.get("/", (req, res) => {
    res.send("WEBD 172 Week 12 Secure Express API Demo");
});

app.post(
    "/api/register",
    [
        body("name").trim().notEmpty().withMessage("Name is required"),
        body("email").trim().isEmail().withMessage("A valid email is required"),
        body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
    ],
    async (req, res, next) => {
        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { name, email, password } = req.body;
            const normalizedEmail = email.toLowerCase();

            const existingUser = await User.findOne({ email: normalizedEmail });

            if (existingUser) {
                return res.status(400).json({ message: "Unable to register user." });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            await User.create({
                name,
                email: normalizedEmail,
                password: hashedPassword
            });

            res.status(201).json({ message: "User registered successfully" });
        } catch (error) {
            next(error);
        }
    }
);

app.post(
    "/api/login",
    [
        body("email").trim().isEmail().withMessage("A valid email is required"),
        body("password").notEmpty().withMessage("Password is required")
    ],
    async (req, res, next) => {
        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password } = req.body;
            const user = await User.findOne({ email: email.toLowerCase() });

            if (!user) {
                return res.status(401).json({ message: "Invalid email or password" });
            }

            const passwordMatches = await bcrypt.compare(password, user.password);

            if (!passwordMatches) {
                return res.status(401).json({ message: "Invalid email or password" });
            }

            const token = jwt.sign(
                { userId: user._id },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            res.json({ message: "Login successful", token });
        } catch (error) {
            next(error);
        }
    }
);

app.get(
    "/api/profile",
    authenticateToken,
    async (req, res, next) => {
        try {
            const user = await User.findById(req.user.userId).select("-password");

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.json(user);
        } catch (error) {
            next(error);
        }
    }
);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
