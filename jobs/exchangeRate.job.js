const cron = require("node-cron");
const axios = require("axios");

const DailyRate = require("../models/DailyAvgRate");
const DailyRateLog = require("../models/DailyAvgRateLog");

const BOT_URL =
  "https://gateway.api.bot.or.th/Stat-ExchangeRate/v2/DAILY_AVG_EXG_RATE/";

// cron.schedule("*/1 * * * *", async () => {
//   try {
//     function formatDate(date = new Date()) {
//       const yyyy = date.getFullYear();
//       const mm = String(date.getMonth() + 1).padStart(2, "0"); // เดือนเริ่มที่ 0
//       const dd = String(date.getDate()).padStart(2, "0");

//       return `${yyyy}-${mm}-${dd}`;
//     }
//     const today = formatDate();
//     const res = await axios.get(BOT_URL, {
//       params: {
//         start_period: today,
//         end_period: today,
//       },
//       headers: {
//         Authorization: process.env.BOT_CLIENT_ID,
//         Accept: "application/json",
//       },
//     });

//     const data = res.data;

//     // ✅ update current rate (upsert)
//     await DailyRate.findOneAndUpdate(
//       {},
//       { data, updatedAt: new Date() },
//       { upsert: true },
//     );

//     // ✅ insert log (TTL 30 วัน)
//     await DailyRateLog.create({ data });

//     console.log("✅ Exchange rate updated", new Date());
//   } catch (err) {
//     console.error("❌ Exchange rate update failed:", err.message);
//   }
// });

function formatDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// ✅ timezone-safe (Asia/Bangkok)
function getYesterdayTH() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  local.setDate(local.getDate() - 1);
  return local;
}

async function updateExchangeRate() {
  try {
    const yesterday = getYesterdayTH();
    const dateStr = formatDate(yesterday); // ✅ BOT ต้องการแบบนี้

    const res = await axios.get(BOT_URL, {
      params: {
        start_period: dateStr,
        end_period: dateStr,
      },
      headers: {
        Authorization: process.env.BOT_CLIENT_ID,
        Accept: "application/json",
      },
    });

    const data = res.data;

    // update current
    await DailyRate.findOneAndUpdate(
      {},
      { data, updatedAt: new Date() },
      { upsert: true }
    );

    // insert history (TTL 30 วัน)
    await DailyRateLog.create({ data });

    console.log("✅ Exchange rate updated for", dateStr);
  } catch (err) {
    console.error("❌ Exchange rate update failed:", err.message);
  }
}

// ▶️ run ครั้งแรกตอน start
updateExchangeRate();

// ⏰ run ทุกวันตี 5 (เวลาไทย)
cron.schedule(
  "0 5 * * *",
  updateExchangeRate,
  { timezone: "Asia/Bangkok" }
);