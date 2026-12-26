
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config({ path: "./src/.env" });

const createAdmin = async () => {
  try {
    // Validate environment variables
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin environment variables are missing.");
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error("Admin password must be at least 12 characters.");
    }

    // Connect to MongoDB
    await connectDB();

    // Prevent duplicate initial Admin creation
    const existingAdmin = await User.findOne({ role: "admin" });

    if (existingAdmin) {
      throw new Error("An Admin account already exists.");
    }

    // Check duplicate email
    const existingUser = await User.findOne({
      email: ADMIN_EMAIL.trim().toLowerCase(),
    });

    if (existingUser) {
      throw new Error("This email is already registered.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    // Create initial Admin
    const admin = await User.create({
      fullName: ADMIN_NAME.trim(),
      email: ADMIN_EMAIL.trim().toLowerCase(),
      password: hashedPassword,
      role: "admin",
      status: "active",
    });

    console.log("Initial Admin account created successfully.");
    console.log("Admin ID:", admin._id);
    console.log("Admin Email:", admin.email);

  } catch (error) {
    console.error("Admin Setup Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
