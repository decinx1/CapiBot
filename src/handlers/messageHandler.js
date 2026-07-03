const { sendMessage } = require("../utils/sendMessage");

const FORM_URL = "https://capi-crochet.vercel.app"; // reemplazar con el link del formulario de cotización

const RESPUESTAS = {
  bienvenida: `¡Hola! 👋 Bienvenido a *Capibara's Crochet* 🧶

Somos especialistas en:
✦ Muñecos y amigurumis
✦ Llaveros artesanales
✦ Diseños personalizados
✦ Arreglos de flores en crochet

Escribe una de estas opciones:
▸ *catalogo* — ver nuestros productos
▸ *cotizacion* — solicitar precio personalizado
▸ *info* — horarios y contacto`,

  catalogo: `🧶 Nuestro catálogo en línea:
https://capi-crochet.vercel.app/#catalogo

Ahí puedes ver todos nuestros diseños disponibles.
¿Te interesa alguno en especial? ✨`,

  cotizacion: `¡Perfecto! Llena este formulario con los detalles de lo que quieres y te respondemos con precio y tiempo de entrega 👇

${FORM_URL}

Solo tarda 2 minutos 😊`,

  info: `📍 *Capibara's Crochet*

🕐 Horario: Lunes a Sábado de 10am a 8pm
📦 Envíos a toda la república
💬 Respondemos en menos de 24 horas

¿En qué más puedo ayudarte?`,

  default: `No entendí tu mensaje 😅

Escribe una de estas opciones:
▸ *catalogo*
▸ *cotizacion*
▸ *info*`,
};

async function handleMessage(from, text) {
  const msg = text.toLowerCase().trim();

  let respuesta;

  if (msg.includes("hola") || msg.includes("buenas") || msg.includes("buenos") || msg.includes("buen dia")) {
    respuesta = RESPUESTAS.bienvenida;
  } else if (msg.includes("catalogo") || msg.includes("catálogo") || msg.includes("productos")) {
    respuesta = RESPUESTAS.catalogo;
  } else if (msg.includes("cotizacion") || msg.includes("cotización") || msg.includes("precio") || msg.includes("cuanto")) {
    respuesta = RESPUESTAS.cotizacion;
  } else if (msg.includes("info") || msg.includes("horario") || msg.includes("envio") || msg.includes("envío")) {
    respuesta = RESPUESTAS.info;
  } else {
    respuesta = RESPUESTAS.default;
  }

  await sendMessage(from, respuesta);
}

module.exports = { handleMessage };
