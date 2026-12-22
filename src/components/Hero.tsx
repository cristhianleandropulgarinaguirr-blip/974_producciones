import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Film, Video, Palette, ArrowUpRight, MessageSquare, FileText, CheckCircle2 } from 'lucide-react';
import { HeroVideo } from './HeroVideo';
import { ImageSlotWrapper } from './ImageSlotWrapper';
import { imagenes, videos } from '../config/imagenes';
import { enlaceWhatsApp } from '../config/sitio';

interface HeroProps {
  onOpenWhatsApp?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWhatsApp }) => {
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);

  const handleWhatsApp = () => {
    if (onOpenWhatsApp) {
      onOpenWhatsApp();
    } else {
      window.open(enlaceWhatsApp(), '_blank');
    }
  };

  return (
    <section id="inicio" className="relative pb-20 overflow-hidden">
      <HeroVideo />
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 4 Core Metrics / Technical Milestones */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 pt-10 border-t border-white/10 text-center">
          <div className="p-4 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-sm">
            <div className="font-bebas text-3xl sm:text-4xl text-[#00D2FF] tracking-wider font-normal">
              EN CRECIMIENTO
            </div>
            <div className="font-gothic text-[11px] sm:text-xs text-[#D5DBE5] tracking-widest uppercase mt-1">
              PROYECTOS EN DESARROLLO
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-sm">
            <div className="font-bebas text-3xl sm:text-4xl text-[#E5A93C] tracking-wider font-normal">
              A MEDIDA
            </div>
            <div className="font-gothic text-[11px] sm:text-xs text-[#D5DBE5] tracking-widest uppercase mt-1">
              DIRECCIÓN VISUAL
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-sm">
            <div className="font-bebas text-3xl sm:text-4xl text-white tracking-wider font-normal">
              4K RAW
            </div>
            <div className="font-gothic text-[11px] sm:text-xs text-[#D5DBE5] tracking-widest uppercase mt-1">
              CINE ANAMÓRFICO
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-sm">
            <div className="font-bebas text-3xl sm:text-4xl text-[#00D2FF] tracking-wider font-normal">
              BOGOTÁ
            </div>
            <div className="font-gothic text-[11px] sm:text-xs text-[#D5DBE5] tracking-widest uppercase mt-1">
              BASE COLOMBIA
            </div>
          </div>
        </div>

        {/* Section: ÚLTIMOS LANZAMIENTOS (from Image 3) */}
        <div className="mt-24 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Text & Editorial Features */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <span className="text-xs font-mono text-[#00D2FF] tracking-widest uppercase block mb-1">
                  • RELEASES & PORTAFOLIO
                </span>
                <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
                  ÚLTIMOS LANZAMIENTOS
                </h2>
              </div>

              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                Cada toma es una declaración estética. Fusionamos la cinematografía independiente de calle con técnicas ópticas, etalonaje y un tratamiento sonoro pensado para la identidad de cada proyecto.
              </p>

              {/* Technical Feature Cards */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-[#151922]/60 border border-white/10 hover:border-[#00D2FF]/40 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-white font-montserrat text-xs font-semibold">
                      <Video className="w-4 h-4 text-[#00D2FF]" />
                      <span>Producción y Rodaje</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#00D2FF] bg-[#00D2FF]/10 px-2 py-0.5 rounded border border-[#00D2FF]/20">
                      DISPONIBLE SEGÚN PROYECTO
                    </span>
                  </div>
                  <p className="text-xs text-[#D5DBE5] font-poppins">
                    Cámaras de cine digital, ópticas anamórficas prime y equipo técnico de iluminación para sets y exteriores nocturnos.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#151922]/60 border border-white/10 hover:border-[#E5A93C]/40 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-white font-montserrat text-xs font-semibold">
                      <Palette className="w-4 h-4 text-[#E5A93C]" />
                      <span>Color Grading de Autor</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#E5A93C] bg-[#E5A93C]/10 px-2 py-0.5 rounded border border-[#E5A93C]/20">
                      DAVINCI STUDIO
                    </span>
                  </div>
                  <p className="text-xs text-[#D5DBE5] font-poppins">
                    Estilización cromática urbana, emulación de película 35mm y balance óptico adaptado a narrativa musical.
                  </p>
                </div>
              </div>

              {/* Showreel Callout */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveVideoModal('showreel')}
                  className="flex items-center gap-3 text-left group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#00D2FF]/15 text-[#00D2FF] border border-[#00D2FF]/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#00D2FF] group-hover:text-black transition-all">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                  <div>
                    <div className="font-montserrat text-xs font-bold text-white group-hover:text-[#00D2FF] transition-colors">
                      SHOWREEL OFICIAL
                    </div>
                    <div className="text-[11px] font-mono text-[#9AA4B2]">
                      Duración: 2m 40s • 4K DCI
                    </div>
                  </div>
                </button>

                <a
                  href="#galeria"
                  className="text-xs font-montserrat font-bold text-[#00D2FF] hover:underline flex items-center gap-1"
                >
                  <span>VER TODO</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: 2 Featured Media Release Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card 1: CIRCUITO NOCTURNO */}
              <div className="rounded-xl overflow-hidden bg-[#151922]/80 border border-white/10 hover:border-[#00D2FF]/50 transition-all duration-300 group flex flex-col justify-between">
                <div>
                  <div className="relative">
                    <ImageSlotWrapper
                      slotId="hero-circuito"
                      title="Release: Circuito Nocturno"
                      aspectRatio="aspect-video"
                      showViewfinderMarks={true}
                      viewfinderTopLeft="4K DCI • 24FPS"
                      viewfinderTopRight="ESTRENO 2025"
                      placeholderText="img"
                    />
                    {/* Play button overlay */}
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal('circuito')}
                      className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors"
                      aria-label="Ver Ficha de Circuito Nocturno"
                    >
                      <div className="w-12 h-12 rounded-full bg-black/70 border border-[#00D2FF]/50 text-[#00D2FF] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#00D2FF] group-hover:text-black transition-all shadow-xl">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </button>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#00D2FF]">
                      <span>TRAP & HIP-HOP URBANO</span>
                      <span className="text-[#D5DBE5]">Bogotá, DC</span>
                    </div>

                    <h3 className="font-bebas text-2xl text-white tracking-wide group-hover:text-[#00D2FF] transition-colors">
                      CIRCUITO NOCTURNO
                    </h3>

                    <p className="font-poppins text-xs text-[#D5DBE5] line-clamp-2 leading-relaxed">
                      Videoclip grabado íntegramente con lentes anamórficos nocturnos y post-producción con paletas de alto contraste en las calles de la capital.
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#E5A93C]">974 DIRECTED</span>
                  <Link
                    to="/galeria"
                    className="text-[#00D2FF] hover:underline flex items-center gap-1"
                  >
                    <span>Ver Ficha</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 2: RITMO & SOMBRA */}
              <div className="rounded-xl overflow-hidden bg-[#151922]/80 border border-white/10 hover:border-[#E5A93C]/50 transition-all duration-300 group flex flex-col justify-between">
                <div>
                  <div className="relative">
                    <ImageSlotWrapper
                      slotId="hero-ritmo"
                      title="Release: Ritmo & Sombra"
                      aspectRatio="aspect-video"
                      showViewfinderMarks={true}
                      viewfinderTopLeft="AFROBEAT • 6K"
                      viewfinderTopRight="EN TENDENCIA"
                      placeholderText="img"
                    />
                    {/* Play button overlay */}
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal('ritmo')}
                      className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors"
                      aria-label="Ver Ficha de Ritmo y Sombra"
                    >
                      <div className="w-12 h-12 rounded-full bg-black/70 border border-[#E5A93C]/50 text-[#E5A93C] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#E5A93C] group-hover:text-black transition-all shadow-xl">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </button>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#E5A93C]">
                      <span>AFROBEAT • LIVE SESSION</span>
                      <span className="text-[#D5DBE5]">Medellín • BOG</span>
                    </div>

                    <h3 className="font-bebas text-2xl text-white tracking-wide group-hover:text-[#E5A93C] transition-colors">
                      RITMO & SOMBRA
                    </h3>

                    <p className="font-poppins text-xs text-[#D5DBE5] line-clamp-2 leading-relaxed">
                      Sesión en vivo filmada en estudio multicámara con diseño lumínico envolvente y master de audio multicanal directo.
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#00D2FF]">FULL POST 4K</span>
                  <Link
                    to="/galeria"
                    className="text-[#E5A93C] hover:underline flex items-center gap-1"
                  >
                    <span>Ver Ficha</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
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

      {/* Video / Info Modal preview */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#12151D] border border-white/20 rounded-xl p-6 max-w-lg w-full text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#00D2FF]/20 text-[#00D2FF] flex items-center justify-center">
              <Film className="w-6 h-6" />
            </div>
            <h4 className="font-bebas text-2xl text-white tracking-wide">
              {activeVideoModal === 'showreel'
                ? 'SHOWREEL OFICIAL 974'
                : activeVideoModal === 'circuito'
                ? 'CIRCUITO NOCTURNO'
                : 'RITMO & SOMBRA'}
            </h4>
            <p className="font-poppins text-xs text-[#D5DBE5] leading-relaxed">
              Producción cinematográfica rodada en Bogotá D.C. Equipos: Sony FX6 Cine, Red Komodo 6K y lentes anamórficos Atlas. Estructura lista para vincular tu archivo de video o mockup oficial.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <a
                href="#contacto"
                onClick={() => setActiveVideoModal(null)}
                className="px-4 py-2 text-xs bg-[#00D2FF] text-black font-semibold rounded hover:bg-[#00B4DC]"
              >
                Cotizar Proyecto Similar
              </a>
              <button
                type="button"
                onClick={() => setActiveVideoModal(null)}
                className="px-4 py-2 text-xs bg-white/10 text-white rounded hover:bg-white/15"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
