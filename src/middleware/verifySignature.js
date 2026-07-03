const crypto = require("crypto");
const { APP_SECRET } = require("../config");

// Meta firma cada POST con HMAC-SHA256 usando el APP_SECRET.
// Si la firma no coincide, la petición no viene de Meta → 403.
function verifySignature(req, res, next) {
  const signature = req.headers["x-hub-signature-256"];

  if (!signature) {
    return res.status(403).json({ error: "Firma ausente" });
  }

  const expected = "sha256=" + crypto
    .createHmac("sha256", APP_SECRET)
    .update(req.rawBody)
    .digest("hex");

  const valid = crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expected)
  );

  if (!valid) {
    return res.status(403).json({ error: "Firma inválida" });
  }

  next();
}

module.exports = verifySignature;
