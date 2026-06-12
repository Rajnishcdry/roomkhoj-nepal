const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");

dotenv.config();
connectDB();

const createAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({
      email: "admin@roomkhoj.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    await User.create({
      fullName: "RoomKhoj Admin",
      email: "admin@roomkhoj.com",
      phone: "9800000001",
      password: "admin123",
      role: "admin",
      isVerified: true,
    });

    console.log("Admin created successfully");
    console.log("Email: admin@roomkhoj.com");
    console.log("Password: admin123");

    process.exit();
  } catch (error) {
    console.error("Create Admin Error:", error);
    process.exit(1);
  }
};

createAdmin();
