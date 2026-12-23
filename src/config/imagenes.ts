// =====================================================================
//  IMÁGENES Y VIDEOS DEL SITIO  (aquí se decide qué foto va en cada lugar)
// =====================================================================
//  Cómo se cambia una foto:
//    1. Copia la foto nueva a la carpeta  public/
//    2. Cambia el nombre del archivo en la línea que quieras de abajo.
//    Ejemplo:  'servicio-2': '/11.jpeg'   →   'servicio-2': '/16.jpeg'
//  La clave de la izquierda (ej. 'servicio-2') NO se cambia: es el "nombre del
//  espacio" que usan los componentes. Solo cambias el archivo de la derecha.
// =====================================================================

export const imagenes: Record<string, string> = {
  // Logo y fondo general
  'logo-brand': '/logo.png', // logo con fondo transparente
  'rene-mahecha': '/4.jpeg',
  'bg-overlay': '/2.jpeg', // fondo de toda la página

  // Quiénes Somos y portada
  'bts-set-1': '/9.jpeg',
  'bts-set-2': '/14.jpeg',
  'bts-set-3': '/11.jpeg',

  // Página Servicios
  'servicio-1': '/13.jpeg',
  'servicio-2': '/fotos-servicios/portadas.jpg',
  'servicio-3': '/fotos-servicios/fotografia.jpg',
  'servicio-4': '/fotos-servicios/concierto.jpg',
  'servicio-5': '/fotos-servicios/cypher.jpg',
  'servicio-6': '/fotos-servicios/videoarte.jpg',
};

// Videos (ya comprimidos). "poster" es la imagen que se ve antes de darle play.
export const videos = {
  portada: { src: '/portada.mp4', poster: '/portada.jpg' },
  showreel: { src: '/video1.mp4', poster: '/poster-video1.jpg', etiqueta: 'SHOWREEL OFICIAL 974' },
  cypher: { src: '/video2.mp4', poster: '/poster-video2.jpg', etiqueta: 'CYPHER 974' },
};
