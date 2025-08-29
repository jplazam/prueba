import { Router } from "express";
import { Flight } from "../models/Flight";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json(flight);
  } catch (err) {
    res.status(400).json({ error: err });
  }
});

router.get("/", async (_req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.get("/:flightCode", async (req, res) => {
  try {
    const flight = await Flight.findOne({ flightCode: req.params.flightCode });
    if (!flight) return res.status(404).json({ message: "Flight not found" });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

router.put("/:flightCode", async (req, res) => {
  try {
    const flight = await Flight.findOneAndUpdate(
      { flightCode: req.params.flightCode },
      req.body,
      { new: true }
    );
    if (!flight) return res.status(404).json({ message: "Flight not found" });
    res.json(flight);
  } catch (err) {
    res.status(400).json({ error: err });
  }
});

router.delete("/:flightCode", async (req, res) => {
  try {
    const result = await Flight.findOneAndDelete({ flightCode: req.params.flightCode });
    if (!result) return res.status(404).json({ message: "Flight not found" });
    res.json({ message: "Flight deleted" });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

export default router;
