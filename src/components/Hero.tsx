import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, FileText } from 'lucide-react';
import { HeroVideo } from './HeroVideo';
import { YouTubeCard } from './YouTubeCard';
import { videosYoutube } from '../config/videosYoutube';
import { videos } from '../config/imagenes';
import { enlaceWhatsApp } from '../config/sitio';

interface HeroProps {
  onOpenWhatsApp?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWhatsApp }) => {
  const handleWhatsApp = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp();
    } else {
      window.open(enlaceWhatsApp(), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="inicio" className="relative pb-20 overflow-hidden">
      <HeroVideo />
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Últimos lanzamientos: videos de YouTube */}
        <div className="pt-16">
          <div className="max-w-2xl mb-8 space-y-3">
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">ÚLTIMOS LANZAMIENTOS</h2>
            <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
              Cada toma es una declaración estética. Fusionamos la cinematografía independiente de calle con técnicas ópticas, etalonaje y un tratamiento sonoro pensado para la identidad de cada proyecto.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {videosYoutube.map((video) => (
              <YouTubeCard key={video.id} {...video} />
            ))}
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
            <div>
              <span className="text-xs font-mono text-[#E5A93C] tracking-widest uppercase block mb-1">
                VIDEO • ARCHIVO PÚBLICO
              </span>
              <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
                SHOWREEL Y REGISTRO DE SET
              </h2>
            </div>
            <span className="text-xs font-mono text-[#9AA4B2]">REPRODUCCIÓN DIRECTA • MP4</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[videos.showreel, videos.cypher].map((video) => (
              <div key={video.src} className="overflow-hidden rounded-xl border border-white/10 bg-black/70">
                <video
                  className="w-full aspect-video object-cover"
                  src={video.src}
                  poster={video.poster}
                  controls
                  muted
                  preload="metadata"
                  playsInline
                  aria-label={video.etiqueta}
                />
                <div className="px-4 py-3 text-xs font-mono text-[#D5DBE5] uppercase tracking-wider">
                  {video.etiqueta}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Banner (from Image 3) */}
        <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#151922]/90 via-[#16202C]/80 to-[#101920]/90 border border-[#00D2FF]/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-2xl">
            <span className="text-xs font-mono text-[#00D2FF] uppercase tracking-widest">
              ¿TIENES UNA IDEA LISTA PARA FILMAR?
            </span>
            <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
              TRANSFORMEMOS TU MÚSICA EN CINE
            </h3>
            <p className="font-poppins text-xs sm:text-sm text-[#D5DBE5]">
              Cuéntanos de qué trata tu canción o proyecto. Te respondemos con una propuesta visual y cronograma técnico en menos de 24 horas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleWhatsApp}
              className="px-6 py-3 rounded bg-[#E5A93C] hover:bg-[#F2B94F] text-[#0A0C10] font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(229,169,60,0.35)] flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>HABLAR POR WHATSAPP</span>
            </button>

            <Link
              to="/contacto"
              className="px-6 py-3 rounded bg-[#1F2633] hover:bg-[#283244] text-white border border-white/10 font-gothic font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#00D2FF]" />
              <span>FORMULARIO DETALLADO</span>
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
};
