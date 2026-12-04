// =====================================================================
//  DATOS DE CONTACTO DEL SITIO  (se cambian aquí una sola vez)
// =====================================================================
//  Antes el número de WhatsApp estaba repetido en 5 archivos distintos.
//  Ahora vive solo aquí: si cambia, lo cambias en una línea y listo.
// =====================================================================

// Número con código de país, sin "+" ni espacios (57 = Colombia)
export const WHATSAPP_NUMERO = '573129740000';

export const MENSAJE_COTIZAR =
  'Hola 974 Producciones, me gustaría cotizar un proyecto audiovisual.';

// Arma el enlace que abre WhatsApp con un mensaje ya escrito
export const enlaceWhatsApp = (mensaje: string = MENSAJE_COTIZAR) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;

// Redes sociales  → PENDIENTE: poner los enlaces reales de 974 Producciones
export const REDES = {
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  youtube: 'https://youtube.com',
  vimeo: 'https://vimeo.com',
};

// Envío del formulario de cotización al CORREO (opcional, gratis).
//  - Vacío ('')  → el formulario envía la cotización por WhatsApp.
//  - Con enlace  → el formulario envía un correo (ej. servicio Formspree:
//                  'https://formspree.io/f/xxxxxxxx'). Se explica en el README.
export const FORM_ENDPOINT = '';
