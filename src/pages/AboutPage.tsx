import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, Clapperboard, Globe2, Sparkles, ArrowRight, Quote, Camera, ChevronRight } from 'lucide-react';
import { ImageSlotWrapper } from '../components/ImageSlotWrapper';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32 pb-20 relative overflow-hidden animate-fadeIn">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#00D2FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#E5A93C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#5E6877] mb-6">
          <Link to="/" className="hover:text-[#00D2FF] transition-colors">
            INICIO
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[#00D2FF] uppercase font-semibold">QUIÉNES SOMOS</span>
        </div>

        {/* Section Top Header (from Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF] tracking-widest uppercase mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
              <span>MANIFIESTO • DIRECCIÓN • EQUIPO</span>
              <span className="text-white/30 hidden sm:inline">• REC [•] 24FPS / 4K UHD</span>
            </div>
            <h1 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white tracking-wide">
              NOSOTROS / <span className="text-[#E5A93C]">974 PRODUCCIONES</span>
            </h1>
            <p className="font-poppins text-xs sm:text-sm text-[#A0AAB8] mt-1 max-w-2xl">
              Arquitectura visual independiente, narrativa de calle y rigor cinematográfico de alto impacto con base en Bogotá, Colombia.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-[#151922]/80 border border-white/10 text-right shrink-0">
            <div className="text-[10px] font-mono text-[#5E6877] uppercase tracking-wider">
              LOCACIÓN CENTRAL
            </div>
            <div className="font-montserrat text-xs font-bold text-white uppercase">
              BOGOTÁ, COLOMBIA
            </div>
            <div className="text-[10px] font-mono text-[#E5A93C] uppercase mt-1">
              ENFOQUE PRIMARIO: CINE & VIDEOCLIPS
            </div>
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
                  showViewfinderMarks={true}
                  viewfinderTopLeft="ISO 800 • 5600K"
                  viewfinderTopRight="REC [•] 01h 04m"
                  placeholderText="img"
                  customOverlay={
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end pointer-events-auto">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-[#00D2FF]/20 text-[#00D2FF] text-[10px] font-mono font-bold tracking-wider uppercase border border-[#00D2FF]/30">
                          LEAD DIRECTOR | DOP
                        </span>
                        <span className="text-[10px] font-mono text-[#A0AAB8]">
                          BOGOTÁ
                        </span>
                      </div>
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider">
                        RENÉ MAHECHA
                      </h3>
                      <p className="font-montserrat text-xs text-[#E5A93C] font-medium tracking-wide">
                        Fotografía & Dirección Visual
                      </p>
                    </div>
                  }
                />
              </div>

              {/* Viewfinder Spec Bar */}
              <div className="mt-3 px-3 py-2 rounded-lg bg-black/50 border border-white/5 flex items-center justify-between text-[11px] font-mono text-[#5E6877]">
                <span className="text-[#00D2FF]">FOCAL 35mm T2.0</span>
                <span>SHUTTER 180°</span>
                <span className="text-[#E5A93C]">CINE RAW</span>
              </div>
            </div>

            {/* BTS / Detrás de Cámaras Grid (3 miniaturas) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#00D2FF] tracking-widest uppercase flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  DETRÁS DE ESCENA (BTS)
                </span>
                <span className="text-[10px] font-mono text-[#5E6877]">
                  EN SET • 2025
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <ImageSlotWrapper
                  slotId="about-bts-1"
                  title="BTS: Rodaje Nocturno Chapinero"
                  aspectRatio="aspect-square"
                  showViewfinderMarks={false}
                  placeholderText="img"
                />
                <ImageSlotWrapper
                  slotId="about-bts-2"
                  title="BTS: Dirección de Luces & Rig"
                  aspectRatio="aspect-square"
                  showViewfinderMarks={false}
                  placeholderText="img"
                />
                <ImageSlotWrapper
                  slotId="about-bts-3"
                  title="BTS: Color Grading en DaVinci"
                  aspectRatio="aspect-square"
                  showViewfinderMarks={false}
                  placeholderText="img"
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

              <p className="font-poppins text-xs sm:text-sm text-[#A0AAB8] leading-relaxed">
                En 974 Producciones entendemos que un videoclip no es un accesorio promocional pasajero: es el vehículo definitivo para forjar el mito del artista. Nos apasiona la textura cinematográfica, los contrastes lumínicos tajantes y la estética underground que desafía los estándares comerciales genéricos.
              </p>

              <p className="font-poppins text-xs sm:text-sm text-[#A0AAB8] leading-relaxed">
                Cada cuadro que capturamos en Bogotá o en cualquier locación del país es tratado con rigor óptico, paletas calibradas en DaVinci Resolve y un diseño de producción que fusiona el estilismo callejero con la disciplina de largometraje.
              </p>
            </div>

            {/* Los 3 Pilares Creativos (01, 02, 03) */}
            <div className="space-y-4 pt-2">
              <span className="text-xs font-mono text-[#00D2FF] tracking-widest uppercase">
                // PILARES DEL LENGUAJE 974
              </span>

              <div className="space-y-3">
                {/* Pilar 1 */}
                <div className="p-4 rounded-xl bg-[#131720]/80 border border-white/10 hover:border-[#00D2FF]/40 transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="font-bebas text-3xl text-[#00D2FF] shrink-0 leading-none">
                      01
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-bebas text-xl text-white tracking-wide flex items-center gap-2">
                        <span>DIRECCIÓN DE ARTE</span>
                        <Palette className="w-3.5 h-3.5 text-[#00D2FF]" />
                      </h4>
                      <p className="font-poppins text-xs text-[#A0AAB8] leading-relaxed">
                        Curaduría exhaustiva de vestuario, estilismo, utilería y ambientación. Creamos mundos coherentes donde cada elemento en cuadro comunica la personalidad y la era del artista.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pilar 2 */}
                <div className="p-4 rounded-xl bg-[#131720]/80 border border-white/10 hover:border-[#E5A93C]/40 transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="font-bebas text-3xl text-[#E5A93C] shrink-0 leading-none">
                      02
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-bebas text-xl text-white tracking-wide flex items-center gap-2">
                        <span>LENGUAJE CINEMATOGRÁFICO</span>
                        <Clapperboard className="w-3.5 h-3.5 text-[#E5A93C]" />
                      </h4>
                      <p className="font-poppins text-xs text-[#A0AAB8] leading-relaxed">
                        Lentes anamórficos, flares controlados, iluminación expresionista y encuadres con intención dramática. Convertimos locaciones cotidianas en escenas memorables de cine.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pilar 3 */}
                <div className="p-4 rounded-xl bg-[#131720]/80 border border-white/10 hover:border-white/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="font-bebas text-3xl text-white shrink-0 leading-none">
                      03
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-bebas text-xl text-white tracking-wide flex items-center gap-2">
                        <span>DESARROLLO DE PERSONAJES Y MUNDOS</span>
                        <Globe2 className="w-3.5 h-3.5 text-[#00D2FF]" />
                      </h4>
                      <p className="font-poppins text-xs text-[#A0AAB8] leading-relaxed">
                        No grabamos poses vacías; construimos un alter ego sólido para el músico o colectivo, dotándolo de mística, narrativa y presencia en tarima o pantalla.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sello de Calidad & Cita */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C] shrink-0">
                  <Quote className="w-4 h-4" />
                </div>
                <div className="text-xs font-poppins italic text-[#A0AAB8]">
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
            <p className="font-poppins text-xs text-[#A0AAB8] mt-1">
              Conoce el desglose técnico de cada categoría de rodaje o inicia una conversación directa para tu proyecto.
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
