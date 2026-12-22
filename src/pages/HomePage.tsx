import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Users, Film, Camera, Mail, ArrowRight, ShieldCheck, Video, Play, Sparkles } from 'lucide-react';
import { enlaceWhatsApp } from '../config/sitio';

export const HomePage: React.FC = () => {
  const handleOpenWhatsApp = () => {
    window.open(enlaceWhatsApp(), '_blank');
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn">
      {/* 1. Hero Principal con Portada, Métricas y Lanzamientos Destacados */}
      <Hero onOpenWhatsApp={handleOpenWhatsApp} />

      {/* 2. Directorio de Secciones / Hub Independiente */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF] tracking-widest uppercase mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
              <span>EXPLORA EL ECOSISTEMA • 974 PRODUCCIONES</span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
              UNIVERSO <span className="text-[#00D2FF]">AUDIOVISUAL</span>
            </h2>
            <p className="font-poppins text-xs sm:text-sm text-[#D5DBE5] mt-1 max-w-xl">
              Navega a través de cada una de nuestras áreas especializadas y descubre cómo construimos proyectos cinematográficos con identidad propia.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#9AA4B2]">
            <span>SECCIONES INDEPENDIENTES</span>
            <span className="text-[#E5A93C]">• 4 PÁGINAS</span>
          </div>
        </div>

        {/* 4 Cards Grid - One for each independent page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Quiénes Somos */}
          <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#00D2FF]/40 p-6 flex flex-col justify-between transition-all duration-300 group hover:shadow-[0_0_25px_rgba(0,210,255,0.15)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-[#9AA4B2] uppercase tracking-wider">
                  01 // CREW
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide group-hover:text-[#00D2FF] transition-colors">
                  QUIÉNES SOMOS
                </h3>
                <p className="font-poppins text-xs text-[#D5DBE5] mt-2 leading-relaxed">
                  Conoce el manifiesto de 974, la dirección de arte y el perfil del fotógrafo principal y lead director René Mahecha con visor técnico anamórfico.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 mt-6">
              <Link
                to="/quienes-somos"
                className="w-full py-2.5 px-4 rounded-lg bg-white/5 hover:bg-[#00D2FF] text-white hover:text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-between group-hover:border group-hover:border-[#00D2FF]"
              >
                <span>CONOCER AL EQUIPO</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Servicios */}
          <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#E5A93C]/40 p-6 flex flex-col justify-between transition-all duration-300 group hover:shadow-[0_0_25px_rgba(229,169,60,0.15)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/20 group-hover:scale-110 transition-transform">
                  <Film className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-[#9AA4B2] uppercase tracking-wider">
                  02 // CATÁLOGO
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide group-hover:text-[#E5A93C] transition-colors">
                  SERVICIOS
                </h3>
                <p className="font-poppins text-xs text-[#D5DBE5] mt-2 leading-relaxed">
                  Desglose por Categorías A, B, C y D: videoclips musicales, dirección creativa, fotografía e-commerce y contenido estratégico para redes.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 mt-6">
              <Link
                to="/servicios"
                className="w-full py-2.5 px-4 rounded-lg bg-white/5 hover:bg-[#E5A93C] text-white hover:text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-between group-hover:border group-hover:border-[#E5A93C]"
              >
                <span>VER SERVICIOS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 3: Galería */}
          <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#00D2FF]/40 p-6 flex flex-col justify-between transition-all duration-300 group hover:shadow-[0_0_25px_rgba(0,210,255,0.15)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 group-hover:scale-110 transition-transform">
                  <Camera className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-[#9AA4B2] uppercase tracking-wider">
                  03 // PORTAFOLIO
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide group-hover:text-[#00D2FF] transition-colors">
                  GALERÍA OFICIAL
                </h3>
                <p className="font-poppins text-xs text-[#D5DBE5] mt-2 leading-relaxed">
                  Portafolio curado de producciones, rodajes nocturnos en Bogotá, dirección de fotografía y fichas técnicas interactivas de cada rodaje.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 mt-6">
              <Link
                to="/galeria"
                className="w-full py-2.5 px-4 rounded-lg bg-white/5 hover:bg-[#00D2FF] text-white hover:text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-between group-hover:border group-hover:border-[#00D2FF]"
              >
                <span>EXPLORAR GALERÍA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 4: Contacto */}
          <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#E5A93C]/40 p-6 flex flex-col justify-between transition-all duration-300 group hover:shadow-[0_0_25px_rgba(229,169,60,0.15)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/20 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-[#9AA4B2] uppercase tracking-wider">
                  04 // COTIZAR
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide group-hover:text-[#E5A93C] transition-colors">
                  CONTACTO & BOGOTÁ
                </h3>
                <p className="font-poppins text-xs text-[#D5DBE5] mt-2 leading-relaxed">
                  Oficina en Chapinero, radar geográfico, cotizador técnico detallado y respuesta inmediata para sellos, artistas y productores.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 mt-6">
              <Link
                to="/contacto"
                className="w-full py-2.5 px-4 rounded-lg bg-white/5 hover:bg-[#E5A93C] text-white hover:text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-between group-hover:border group-hover:border-[#E5A93C]"
              >
                <span>IR A CONTACTO</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fast Banner de Rodajes en Bogotá */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-6">
        <div className="p-8 rounded-2xl bg-gradient-to-r from-[#0C1017] via-[#141A24] to-[#0C1017] border border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 shrink-0 mt-1">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#00D2FF] uppercase tracking-wider">
                ESTÁNDAR CINEMATOGRÁFICO
              </span>
              <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-0.5">
                CADA SECCIÓN ES UN CAPÍTULO INDEPENDIENTE
              </h3>
              <p className="font-poppins text-xs text-[#D5DBE5] max-w-xl mt-1 leading-relaxed">
                Revisa cada página a profundidad para conocer nuestra metodología de rodaje, desglose presupuestal, fichas de cámara y canales directos.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/servicios"
              className="px-5 py-2.5 rounded-lg bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              SERVICIOS A-D
            </Link>
            <Link
              to="/contacto"
              className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 font-gothic font-bold text-xs tracking-wider uppercase transition-all"
            >
              COTIZAR
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
