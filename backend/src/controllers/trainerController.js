
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";

// Create Trainer
export const createTrainer = async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;

    // Validate required fields
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Full name, email and password are required.",
      });
    }

    if (fullName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Full name must contain at least 2 characters.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    // Check existing email
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create Trainer account
    const trainer = await User.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      phone: phone?.trim() || null,
      role: "trainer",
      status: "active",
    });

    return res.status(201).json({
      success: true,
      message: "Trainer account created successfully.",
      data: {
        trainer: {
          id: trainer._id,
          fullName: trainer.fullName,
          email: trainer.email,
          phone: trainer.phone,
          role: trainer.role,
          status: trainer.status,
          createdAt: trainer.createdAt,
        },
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    console.error("Create Trainer Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// Get All Trainers
export const getAllTrainers = async (req, res) => {
  try {
    const trainers = await User.find({ role: "trainer" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: trainers.length,
      data: { trainers },
    });
  } catch (error) {
    console.error("Get Trainers Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// Get Trainer By ID
export const getTrainerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid trainer ID.",
      });
    }

    const trainer = await User.findOne({
      _id: id,
      role: "trainer",
    }).select("-password");

    if (!trainer) {
      return res.status(404).json({
        success: false,
        message: "Trainer not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: { trainer },
    });
  } catch (error) {
    console.error("Get Trainer Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
