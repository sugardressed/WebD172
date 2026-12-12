require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");

const courses = [
    { title: "HTML and CSS", description: "Beginning web page development.", units: 3 },
    { title: "JavaScript for Web Development", description: "Client-side JavaScript fundamentals.", units: 3 },
    { title: "Full Stack JavaScript", description: "Node, Express, React, MongoDB, and full-stack development.", units: 3 }
];

async function seed() {
    try {
        await mongoose.connect(
            process.env.MONGODB_URI ||
            "mongodb://127.0.0.1:27017/aiDebugChallenge"
        );
        await Course.deleteMany({});
        await Course.insertMany(courses);
        console.log("Database seeded successfully");
    } finally {
        await mongoose.connection.close();
    }
}
seed();
