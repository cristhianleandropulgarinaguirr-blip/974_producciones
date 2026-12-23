// =====================================================================
//  DATOS DE CONTACTO DEL SITIO  (se cambian aquí una sola vez)
// =====================================================================
//  Antes el número de WhatsApp estaba repetido en 5 archivos distintos.
//  Ahora vive solo aquí: si cambia, lo cambias en una línea y listo.
// =====================================================================

// Número con código de país, sin "+" ni espacios (57 = Colombia)
export const WHATSAPP_NUMERO = '573202783721';

export const MENSAJE_COTIZAR =
  'Hola 974 Producciones, me gustaría cotizar un proyecto audiovisual.';

// Arma el enlace que abre WhatsApp con un mensaje ya escrito
export const enlaceWhatsApp = (mensaje: string = MENSAJE_COTIZAR) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;

// Datos que se muestran en la página de Contacto
export const WHATSAPP_VISIBLE = '+57 320 278 3721';
export const CORREO = 'nuevesetentaycuatro@gmail.com';
// Para no publicar el apartamento, borra " Ap 203" de la línea de abajo
export const DIRECCION = 'Calle 159 54-50 Ap 203, Bogotá - Colombia';
// El mapa busca solo la calle (sin apartamento)
export const ENLACE_MAPA =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Calle 159 54-50, Bogotá, Colombia');

// Redes sociales: pega el enlace completo del perfil entre las comillas.
// Si queda vacío (''), su icono no se muestra.
export const REDES = {
  instagram: 'https://www.instagram.com/nuevesetentaycuatro/',
  facebook: 'https://www.facebook.com/share/1Czei9WsVP/',
  youtube: 'https://youtube.com/@974producciones',
  tiktok: 'https://www.tiktok.com/@974renemahecha',
};

// Envío del formulario de cotización al CORREO (opcional, gratis).
//  - Vacío ('')  → el formulario envía la cotización por WhatsApp.
//  - Con enlace  → el formulario envía un correo (ej. servicio Formspree:
//                  'https://formspree.io/f/xxxxxxxx'). Se explica en el README.
export const FORM_ENDPOINT = '';
