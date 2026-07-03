const { WHATSAPP_TOKEN, PHONE_NUMBER_ID } = require("../config");

const API_URL = `https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`;

async function sendMessage(to, body) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body },
    }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(`Meta API error: ${JSON.stringify(error)}`);
  }

  return res.json();
}

async function sendTemplate(to, templateName, languageCode = "es_MX") {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: templateName,
        language: { code: languageCode },
      },
    }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(`Meta API error: ${JSON.stringify(error)}`);
  }

  return res.json();
}

module.exports = { sendMessage, sendTemplate };
