import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Film } from 'lucide-react';
import { imagenes, videos } from '../config/imagenes';

// Portada en video. El video va sin sonido para que el navegador permita reproducirlo solo.
export const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reproduciendo, setReproduciendo] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React no siempre aplica "muted" a tiempo y los celulares solo permiten
    // reproducir solo un video silenciado, así que lo forzamos aquí.
    video.defaultMuted = true;
    video.muted = true;
    // Intenta arrancar de una vez. Si el celular lo bloquea (ahorro de batería
    // o de datos), lo vuelve a intentar con el primer toque en la pantalla.
    const arrancar = () => { video.play().catch(() => {}); };
    const primerToque = (e: Event) => {
      // El botón de pausa/reproducir ya maneja su propio toque
      if ((e.target as Element).closest('[data-boton-video]')) return;
      arrancar();
    };
    arrancar();
    document.addEventListener('pointerup', primerToque, { once: true });
    return () => document.removeEventListener('pointerup', primerToque);
  }, []);

  const alternar = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative min-h-svh flex items-center justify-center overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover brightness-125"
        src={videos.portada.src}
        poster={videos.portada.poster}
        autoPlay muted loop playsInline preload="auto" aria-hidden="true"
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
      />
      {/* Capa oscura: garantiza que las letras se lean sobre cualquier toma */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-[#07090D]" />

      <div className="relative w-full min-w-0 max-w-4xl mx-auto px-4 pt-28 pb-16 text-center space-y-6 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
        <img src={imagenes['logo-brand']} alt="Logo de 974 Producciones" className="h-16 sm:h-24 w-auto mx-auto" />
        <p className="font-montserrat text-sm sm:text-base font-semibold text-[#00D2FF]">
          Producción de videos musicales & fotografía profesional para artistas.
        </p>
        <h1 className="font-bebas text-[12vw] sm:text-7xl lg:text-8xl leading-none text-white">
          974<span className="text-[#00D2FF]">PRODUCC</span><span className="text-[#E5A93C]">IONES</span>
        </h1>
        <p className="font-poppins text-base sm:text-lg text-white max-w-3xl mx-auto leading-relaxed">
          <strong>SOMOS974</strong>, una productora audiovisual colombiana dedicada a transformar la música en universos
          visuales memorables. Diseñamos la identidad visual completa de tu proyecto para elevar la percepción
          de tu talento y proyectarlo al mundo.
        </p>
        <div className="flex flex-wrap justify-center gap-4 font-gothic font-bold text-sm uppercase tracking-widest">
          <Link to="/servicios" className="px-7 py-3.5 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black flex items-center gap-2">
            <Play className="w-4 h-4 fill-current" /> Explorar proyectos
          </Link>
          <Link to="/contacto" className="px-7 py-3.5 rounded bg-black/60 text-[#E5A93C] border border-[#E5A93C] flex items-center gap-2">
            <Film className="w-4 h-4" /> Cotizar producción
          </Link>
        </div>
      </div>

      <button
        type="button"
        data-boton-video
        onClick={alternar}
        className="absolute bottom-4 left-4 z-10 px-4 py-2.5 rounded-full bg-black/70 border border-white/20 text-white text-xs font-mono flex items-center gap-2"
      >
        {reproduciendo ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        {reproduciendo ? 'Pausar video' : 'Ver video'}
      </button>
    </div>
  );
};
