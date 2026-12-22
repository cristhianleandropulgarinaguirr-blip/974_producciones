// =====================================================================
//  IMÁGENES Y VIDEOS DEL SITIO  (aquí se decide qué foto va en cada lugar)
// =====================================================================
//  Cómo se cambia una foto:
//    1. Copia la foto nueva a la carpeta  public/
//    2. Cambia el nombre del archivo en la línea que quieras de abajo.
//    Ejemplo:  'service-a': '/11.jpeg'   →   'service-a': '/16.jpeg'
//  La clave de la izquierda (ej. 'service-a') NO se cambia: es el "nombre del
//  espacio" que usan los componentes. Solo cambias el archivo de la derecha.
// =====================================================================

export const imagenes: Record<string, string> = {
  // Logo y fondo general
  'logo-brand': '/logo.png', // logo con fondo transparente
  'rene-mahecha': '/4.jpeg',
  'bg-overlay': '/2.jpeg', // fondo de toda la página

  // Sección Servicios (categorías A, B, C, D)
  'service-a': '/11.jpeg',
  'service-b': '/10.jpeg',
  'service-c': '/12.jpeg',
  'service-d': '/14.jpeg',

  // Quiénes Somos y portada
  'bts-set-1': '/9.jpeg',
  'bts-set-2': '/14.jpeg',
  'bts-set-3': '/11.jpeg',
  'about-bts-1': '/10.jpeg',
  'about-bts-2': '/15.jpeg',
  'about-bts-3': '/20.jpeg',
  'hero-circuito': '/18.jpeg',
  'hero-ritmo': '/9.jpeg',

  // Galería de producciones
  'gallery-1': '/13.jpeg',
  'gallery-2': '/7.jpeg',
  'gallery-3': '/19.jpeg',
  'gallery-4': '/12.jpeg',
  'gallery-5': '/20.jpeg',
  'gallery-6': '/1.webp',
};

// Videos (ya comprimidos). "poster" es la imagen que se ve antes de darle play.
export const videos = {
  portada: { src: '/portada.mp4', poster: '/portada.jpg' },
  showreel: { src: '/video1.mp4', poster: '/poster-video1.jpg', etiqueta: 'SHOWREEL OFICIAL 974' },
  cypher: { src: '/video2.mp4', poster: '/poster-video2.jpg', etiqueta: 'CYPHER 974' },
};
