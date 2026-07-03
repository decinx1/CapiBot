const express = require("express");
const { PORT, NODE_ENV, VERIFY_TOKEN } = require("./src/config");
const { helmet, limiter, cors }  = require("./src/middleware/security");
const verifySignature             = require("./src/middleware/verifySignature");
const { handleMessage }           = require("./src/handlers/messageHandler");

const app = express();

// ── Seguridad global ────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors);
app.use(limiter);

// ── Body parsing con rawBody para verificación de firma ────────────────────
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf; // necesario para HMAC-SHA256
    },
  })
);

// ── Health check ───────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok", env: NODE_ENV });
});

// ── Verificación del webhook (Meta confirma que el servidor es tuyo) ────────
app.get("/webhook", (req, res) => {
  const mode      = req.query["hub.mode"];
  const token     = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verificado por Meta ✅");
    return res.status(200).send(challenge);
  }

  res.sendStatus(403);
});

// ── Recepción de mensajes de clientes ──────────────────────────────────────
app.post("/webhook", verifySignature, async (req, res) => {
  res.sendStatus(200); // Meta exige respuesta en < 20 segundos

  try {
    const entry   = req.body.entry?.[0]?.changes?.[0]?.value;
    const mensaje = entry?.messages?.[0];

    if (!mensaje || mensaje.type !== "text") return;

    const from  = mensaje.from;
    const texto = mensaje.text?.body;

    console.log(`[${new Date().toISOString()}] Mensaje de ${from}: ${texto}`);

    await handleMessage(from, texto);
  } catch (err) {
    console.error("Error procesando mensaje:", err.message);
  }
});

// ── Manejo de errores global (sin exponer internos en producción) ───────────
app.use((err, _req, res, _next) => {
  console.error("Error no controlado:", err.message);
  const mensaje = NODE_ENV === "production" ? "Error interno" : err.message;
  res.status(500).json({ error: mensaje });
});

app.listen(PORT, () => {
  console.log(`🚀 CapiBot corriendo en puerto ${PORT} [${NODE_ENV}]`);
});
