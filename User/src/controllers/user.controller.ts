import type { Request, Response } from "express";
import User from "../models/User.js";

export const createUser = async (req: Request, res: Response) => {
    console.log("req.body", req.body);
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).send("Name and email are required");
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).send("User already exists");
    }
    const newUser = new User({ name, email });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};
export const getUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};