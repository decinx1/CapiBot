require("dotenv").config();

const REQUIRED = ["VERIFY_TOKEN", "WHATSAPP_TOKEN", "PHONE_NUMBER_ID", "APP_SECRET"];

for (const key of REQUIRED) {
  if (!process.env[key]) {
    console.error(`❌ Variable de entorno faltante: ${key}`);
    process.exit(1);
  }
}

module.exports = {
  PORT:            process.env.PORT || 3000,
  NODE_ENV:        process.env.NODE_ENV || "development",
  VERIFY_TOKEN:    process.env.VERIFY_TOKEN,
  WHATSAPP_TOKEN:  process.env.WHATSAPP_TOKEN,
  PHONE_NUMBER_ID: process.env.PHONE_NUMBER_ID,
  APP_SECRET:      process.env.APP_SECRET,
};
