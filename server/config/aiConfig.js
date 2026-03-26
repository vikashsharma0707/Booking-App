// server/config/aiConfig.js
require('dotenv').config();   // ← Yeh line add kar do

const AI_CONFIG = {
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
  MODEL: "meta-llama/llama-3-8b-instruct",
  SITE_URL: "http://localhost:3000",
  SITE_NAME: "Railway Booking AI"
};

// Safety Check
if (!AI_CONFIG.OPENROUTER_API_KEY) {
  console.error("❌ ERROR: OPENROUTER_API_KEY is missing in .env file!");
}

module.exports = AI_CONFIG;