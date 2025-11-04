import express from "express";
import Flag from "../models/Flag.js";

const router = express.Router();

// Get all flags
router.get("/", async (req, res) => {
  const flags = await Flag.find();
  res.json(flags);
});

// Create a flag
router.post("/", async (req, res) => {
  const flag = new Flag(req.body);
  await flag.save();
  res.status(201).json(flag);
});

// Update a flag
router.put("/:key", async (req, res) => {
  const flag = await Flag.findOneAndUpdate({ key: req.params.key }, req.body, { new: true });
  res.json(flag);
});

// Delete a flag
router.delete("/:key", async (req, res) => {
  await Flag.findOneAndDelete({ key: req.params.key });
  res.json({ message: "Flag deleted" });
});

export default router;
