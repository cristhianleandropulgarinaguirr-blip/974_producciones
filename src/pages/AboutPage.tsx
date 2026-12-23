import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, ChevronRight } from 'lucide-react';
import { ImageSlotWrapper } from '../components/ImageSlotWrapper';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32 pb-20 relative overflow-hidden animate-fadeIn">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#00D2FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#E5A93C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#9AA4B2] mb-6">
          <Link to="/" className="hover:text-[#00D2FF] transition-colors">
            INICIO
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[#00D2FF] uppercase font-semibold">QUIÉNES SOMOS</span>
        </div>

        {/* Section Top Header (from Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-6 border-b border-white/10">
          <div>
            <h1 className="font-bebas text-[9vw] sm:text-6xl lg:text-7xl text-white tracking-wide break-words">
              NOSOTROS / <span className="text-[#E5A93C]">974PRODUCCIONES.</span>
            </h1>
            <p className="font-poppins text-xs sm:text-sm text-[#D5DBE5] mt-1 max-w-2xl">
              Productora audiovisual basada en la fotografía y el arte dramático; enfocada exclusivamente en hacer videos musicales y fotografía profesional para artistas.
            </p>
          </div>

        </div>

        {/* 2-Column Grid: Columna 1 (Fotógrafo) & Columna 2 (Texto / Manifiesto) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Columna 1: Fotógrafo Principal René Mahecha */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* René Mahecha Card with Viewfinder Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-[#151922]/90 border border-white/15 p-3 sm:p-4 flex-1 flex flex-col justify-between shadow-2xl group">
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-black/60">
                <ImageSlotWrapper
                  slotId="rene-mahecha"
                  title="Fotógrafo Principal: René Mahecha"
                  aspectRatio="h-full w-full"
                  showViewfinderMarks={false}
                  placeholderText="img"
                  customOverlay={
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end pointer-events-auto">
                      <span className="self-start mb-2 px-2 py-0.5 rounded bg-black/60 text-[#00D2FF] text-[10px] font-mono font-bold tracking-wider uppercase border border-[#00D2FF]/30">
                        DIRECTOR & PRODUCTOR GENERAL - COLOMBIA
                      </span>
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider">
                        RENÉ MAHECHA
                      </h3>
                      <p className="font-montserrat text-xs text-[#E5A93C] font-medium tracking-wide">
                        Fotógrafo profesional & Diseñador visual
                      </p>
                    </div>
                  }
                />
              </div>

            </div>
          </div>

          {/* Columna 2: Manifiesto & Los 3 Pilares Creativos */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            {/* Manifiesto Editorial */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
                // MANIFIESTO EDITORIAL
              </span>

              <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
                NO SOLO GRABAMOS; <span className="text-[#00D2FF]">CONSTRUIMOS UNIVERSOS</span>
              </h2>

              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                En 974 Producciones creemos que cada artista tiene un universo propio y que cada historia merece ser contada de una manera única.
              </p>
              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                No buscamos simplemente capturar imágenes, sino interpretar identidades, traducir emociones y transformar la música en experiencias visuales.
              </p>
              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                Creemos en la creatividad sin fronteras, en la fuerza de las ideas y en el poder de las imágenes para llevar el arte más allá de lo convencional.
              </p>
              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                Creamos fotografía y videos musicales desde una mirada cinematográfica, donde la luz, el color, los espacios y las emociones construyen un lenguaje propio.
              </p>
              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                No se trata solamente de mostrar lo que haces, sino de revelar quién eres y hasta dónde puede llegar tu arte.
              </p>
              <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
                Somos 974 Producciones. Imágenes que llevan tu talento al mundo.
              </p>
            </div>

            {/* Sello de Calidad & Cita */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C] shrink-0">
                  <Quote className="w-4 h-4" />
                </div>
                <div className="text-xs font-poppins italic text-[#D5DBE5]">
                  "La imagen no acompaña a la música; la corona y la vuelve eterna."
                  <span className="block not-italic font-mono text-[10px] text-[#E5A93C] mt-0.5">
                    — René Mahecha, Director Visual
                  </span>
                </div>
              </div>

              <div className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#00D2FF] shrink-0">
                974 CREATIVE CREW ©
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Route Navigation Card */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-[#121620] via-[#18212D] to-[#121620] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono text-[#00D2FF] uppercase tracking-wider">
              SIGUIENTE PASO
            </span>
            <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-0.5">
              EXPLORA NUESTROS SERVICIOS O CONTÁCTANOS
            </h3>
            <p className="font-poppins text-xs text-[#D5DBE5] mt-1">
              Conoce cada categoría de servicio audiovisual que se ajusta a su necesidad; o inicia una conversación directa para iniciar tu proyecto.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/servicios"
              className="px-5 py-2.5 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(0,210,255,0.4)]"
            >
              VER SERVICIOS →
            </Link>
            <Link
              to="/contacto"
              className="px-5 py-2.5 rounded bg-white/5 hover:bg-white/10 text-white border border-white/10 font-gothic font-bold text-xs tracking-wider uppercase transition-all"
            >
              COTIZAR AHORA
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
