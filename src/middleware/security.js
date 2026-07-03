const helmet     = require("helmet");
const rateLimit  = require("express-rate-limit");
const cors       = require("cors");

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiadas peticiones, intenta más tarde" },
});

// Meta hace peticiones server-to-server, no desde un navegador.
// CORS bloqueado completamente para el webhook es lo correcto.
const corsOptions = {
  origin: false,
};

module.exports = { helmet, limiter, cors: cors(corsOptions) };
