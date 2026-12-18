require("dotenv").config();

const mongoose = require("mongoose");
const Employee = require("./models/Employee");

const employees = [
  {
    name: "Alice Johnson",
    department: "Engineering",
    position: "Software Engineer",
    salary: 90000,
    hireDate: new Date("2020-03-15"),
    disabled: false,
  },
  {
    name: "Bob Smith",
    department: "Marketing",
    position: "Marketing Specialist",
    salary: 60000,
    hireDate: new Date("2019-07-20"),
    disabled: false,
  },
  {
    name: "Charlie Brown",
    department: "Sales",
    position: "Sales Associate",
    salary: 50000,
    hireDate: new Date("2021-01-10"),
    disabled: false,
  },
  {
    name: "David Wilson",
    department: "Engineering",
    position: "DevOps Engineer",
    salary: 95000,
    hireDate: new Date("2020-11-05"),
    disabled: false,
  },
  {
    name: "Eve Davis",
    department: "Marketing",
    position: "Marketing Manager",
    salary: 80000,
    hireDate: new Date("2018-05-15"),
    disabled: true,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mongooseCourseDemo",
    );

    await Employee.deleteMany({});
    await Employee.insertMany(employees);

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
