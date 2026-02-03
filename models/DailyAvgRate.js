const mongoose = require("mongoose");

const DailyAvgRateSchema = new mongoose.Schema({
  data: {
    type: Object,
    required: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// ✅ สำคัญที่สุด: ต้อง export mongoose.model
module.exports = mongoose.model(
  "DAILY_AVG_EXG_RATE",
  DailyAvgRateSchema
);
