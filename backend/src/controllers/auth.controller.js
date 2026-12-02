import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { CreateStreamUser } from "../lib/stream.js";

// Signup
export async function signup(req, res) {
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

   // Purani line hata do:
// const randomAvatar = `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 100) + 1}.png`;

// Nayi line:
const randomAvatar = `https://api.dicebear.com/9.x/avataaars/png?seed=${encodeURIComponent(email)}&size=128`;

    const newUser = await User.create({ username, email, password, profilePic: randomAvatar });

    try {
      await CreateStreamUser({
        id: newUser._id.toString(),
        name: newUser.username,
        image: newUser.profilePic,
      });
    } catch (err) {
      console.error("Stream creation error:", err);
    }

    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(201).json({ message: "User created successfully", token, user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Login
export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "All fields required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isPasswordCorrect = await user.matchPassword(password);
    if (!isPasswordCorrect) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({ message: "Login successful", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Logout
export function logout(req, res) {
  res.clearCookie("jwt");
  res.status(200).json({ success: true, message: "User logged out successfully" });
}

// Onboard
export async function onboard(req, res) {
  try {
    const userId = req.user._id;
    const { username, bio, nativelang, learninglang, location } = req.body;

    if (!username || !bio || !nativelang || !learninglang || !location) {
      return res.status(400).json({
        message: "All fields are required",
        missingFields: [
          !username && "username",
          !bio && "bio",
          !nativelang && "nativelang",
          !learninglang && "learninglang",
          !location && "location",
        ].filter(Boolean),
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { ...req.body, isonboarded: true },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });
      // ab stream user bhi to banana padega na 
    try {
      await CreateStreamUser({
        id: updatedUser._id.toString(),
        name: updatedUser.username,
        image: updatedUser.profilePic,
      });
    } catch (err) {
      console.error("Stream update error:", err);
    }

    res.status(200).json({ message: "User onboarded successfully", user: updatedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}
