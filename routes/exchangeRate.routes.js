const express = require("express");
const router = express.Router();

const DailyRate = require("../models/DailyAvgRate"); // ✅ path ต้องตรง
const DailyRateLog = require("../models/DailyAvgRateLog");

router.get("/exchange-rate/latest", async (req, res) => {
  try {
    const data = await DailyRate.findOne().sort({ updatedAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/exchange-rate/history", async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 100;
    const data = await DailyRateLog.find()
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
