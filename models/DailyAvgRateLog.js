const mongoose = require("mongoose");

const DailyAvgRateLogSchema = new mongoose.Schema({
  data: {
    type: Object,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24 * 30, // 30 วัน
  },
});

module.exports = mongoose.model(
  "DAILY_AVG_EXG_RATE_LOG",
  DailyAvgRateLogSchema
);
