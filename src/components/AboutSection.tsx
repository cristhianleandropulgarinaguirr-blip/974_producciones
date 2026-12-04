import React from 'react';
import { Palette, Clapperboard, Globe2, Sparkles, ArrowRight, Quote, Camera } from 'lucide-react';
import { ImageSlotWrapper } from './ImageSlotWrapper';

export const AboutSection: React.FC = () => {
  return (
    <section id="quienes-somos" className="py-20 relative overflow-hidden border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#00D2FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#E5A93C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Top Header (from Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF] tracking-widest uppercase mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
              <span>MANIFIESTO • DIRECCIÓN • EQUIPO</span>
              <span className="text-white/30 hidden sm:inline">• REC [•] 24FPS / 4K UHD</span>
            </div>
            <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
              NOSOTROS / <span className="text-[#E5A93C]">974</span>
            </h2>
            <p className="font-poppins text-xs sm:text-sm text-[#A0AAB8] mt-1 max-w-xl">
              Arquitectura visual independiente, narrativa de calle y rigor cinematográfico de alto impacto.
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

        {/* 2-Column Grid: Columna 1 (Texto) & Columna 2 (Fotógrafo) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Columna 2: Fotógrafo Principal (Placed visually prominent on left or right, in Image 1 it's on left col of main grid!) */}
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
                          LEAD DIRECTOR
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#E5A93C]/20 text-[#E5A93C] text-[10px] font-mono font-bold tracking-wider uppercase border border-[#E5A93C]/30">
                          DOP
                        </span>
                      </div>
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider">
                        RENÉ MAHECHA
                      </h3>
                      <div className="font-montserrat text-xs sm:text-sm font-semibold text-[#00D2FF] tracking-wide">
                        Fotografía & Dirección Visual
                      </div>
                    </div>
                  }
                />
              </div>

              {/* Author Quote Box below René's photo */}
              <div className="mt-4 p-4 rounded-xl bg-black/40 border border-white/10 relative">
                <Quote className="w-6 h-6 text-[#E5A93C]/40 absolute top-3 left-3 -scale-x-100" />
                <p className="font-poppins text-xs text-[#E2E2E8] italic pl-6 leading-relaxed">
                  “Cada plano es una declaración estética; cada corte, un pulso de emoción.”
                </p>
                <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-[#5E6877]">
                  <span>FIRMA DE AUTOR • 974</span>
                  <span className="text-[#E5A93C]">DIRECCIÓN A/V</span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna 1: Texto & Pilares Creativos */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Header / Subtítulo */}
            <div>
              <div className="inline-block border-l-2 border-[#00D2FF] pl-2 text-xs font-mono text-[#00D2FF] tracking-widest uppercase mb-1">
                NUESTRA VISIÓN DE ESTUDIO
              </div>
              <h3 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
                QUIÉNES <span className="text-[#E5A93C]">SOMOS</span>
              </h3>
            </div>

            {/* Texto Explicativo Obligatorio (Poppins) */}
            <div className="p-6 rounded-xl bg-[#151922]/70 border border-white/10 backdrop-blur-md">
              <p className="font-poppins text-sm sm:text-base text-[#E2E2E8] leading-relaxed font-light">
                Creemos que cada canción contiene una historia esperando ser mostrada. Por eso, combinamos arte, cinematografía y narrativa para construir experiencias visuales con carácter, estilo e impacto.
              </p>
            </div>

            {/* Nuestros Pilares Creativos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-gothic font-bold text-sm sm:text-base text-white uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E5A93C]" />
                  <span>NUESTROS PILARES CREATIVOS</span>
                </h4>
                <span className="text-[10px] font-mono text-[#5E6877]">01 — 03 CORE SPECS</span>
              </div>

              {/* Pilar 01 */}
              <div className="p-4 rounded-xl bg-[#151922]/80 border border-white/10 hover:border-[#00D2FF]/40 transition-all duration-300 flex items-start gap-4 group">
                <div className="font-bebas text-3xl text-[#00D2FF] px-2.5 py-1 rounded bg-[#00D2FF]/10 border border-[#00D2FF]/20 group-hover:scale-105 transition-transform shrink-0">
                  01
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-gothic font-bold text-sm text-white uppercase tracking-wider group-hover:text-[#00D2FF] transition-colors">
                      DIRECCIÓN DE ARTE
                    </h5>
                    <Palette className="w-4 h-4 text-[#00D2FF]/60" />
                  </div>
                  <p className="font-poppins text-xs text-[#A0AAB8] mt-1 leading-relaxed">
                    Conceptos visuales únicos y personalizados que le otorgan a cada lanzamiento una identidad gráfica inconfundible. Paletas cromáticas narrativas y diseño escenográfico adaptado al artista.
                  </p>
                </div>
              </div>

              {/* Pilar 02 */}
              <div className="p-4 rounded-xl bg-[#151922]/80 border border-white/10 hover:border-[#E5A93C]/40 transition-all duration-300 flex items-start gap-4 group">
                <div className="font-bebas text-3xl text-[#E5A93C] px-2.5 py-1 rounded bg-[#E5A93C]/10 border border-[#E5A93C]/20 group-hover:scale-105 transition-transform shrink-0">
                  02
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-gothic font-bold text-sm text-white uppercase tracking-wider group-hover:text-[#E5A93C] transition-colors">
                      LENGUAJE CINEMATOGRÁFICO
                    </h5>
                    <Clapperboard className="w-4 h-4 text-[#E5A93C]/60" />
                  </div>
                  <p className="font-poppins text-xs text-[#A0AAB8] mt-1 leading-relaxed">
                    Cuidado impecable en la fotografía, la iluminación, la composición y el movimiento de cámara para darle un acabado de nivel de cine a tu música. Óptica anamórfica y etalonaje de color profesional.
                  </p>
                </div>
              </div>

              {/* Pilar 03 */}
              <div className="p-4 rounded-xl bg-[#151922]/80 border border-white/10 hover:border-[#00D2FF]/40 transition-all duration-300 flex items-start gap-4 group">
                <div className="font-bebas text-3xl text-[#00D2FF] px-2.5 py-1 rounded bg-[#00D2FF]/10 border border-[#00D2FF]/20 group-hover:scale-105 transition-transform shrink-0">
                  03
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-gothic font-bold text-sm text-white uppercase tracking-wider group-hover:text-[#00D2FF] transition-colors">
                      DESARROLLO DE PERSONAJES Y MUNDOS
                    </h5>
                    <Globe2 className="w-4 h-4 text-[#00D2FF]/60" />
                  </div>
                  <p className="font-poppins text-xs text-[#A0AAB8] mt-1 leading-relaxed">
                    Creación de atmósferas, personajes y situaciones narrativas que enganchan al espectador y hacen que tu propuesta sea imposible de olvidar. Estética underground con coherencia conceptual.
                  </p>
                </div>
              </div>
            </div>

            {/* 974 CREATIVE CREW Seal Card */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-[#151922] to-[#12202A] border border-[#00D2FF]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="font-bebas text-4xl text-[#00D2FF] tracking-widest px-3 py-1 rounded bg-black/40 border border-[#00D2FF]/30 shrink-0">
                  974
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#5E6877] uppercase tracking-wider">
                    SELLO DE CALIDAD A/V
                  </div>
                  <div className="font-montserrat text-sm font-bold text-white uppercase">
                    974 CREATIVE CREW
                  </div>
                  <p className="text-xs text-[#A0AAB8] font-poppins">
                    Producción técnica sin concesiones. Desde el guion técnico hasta el master final.
                  </p>
                </div>
              </div>

              <a
                href="#servicios"
                className="px-4 py-2.5 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shrink-0 flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,210,255,0.4)]"
              >
                <span>VER SERVICIOS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Section: DETRÁS DE ESCENA • BTS (From Image 1) */}
        <div className="mt-20 pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-xs font-mono text-[#E5A93C] tracking-widest uppercase block mb-1">
                DETRÁS DE ESCENA • BTS
              </span>
              <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
                EN EL SET DE RODAJE
              </h3>
            </div>
            <p className="text-xs font-poppins text-[#A0AAB8] max-w-md">
              Capturas reales del proceso de rodaje nocturno, etalonaje y óptica anamórfica en Bogotá.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* BTS Card 1 */}
            <div className="group rounded-xl overflow-hidden bg-[#151922] border border-white/10 hover:border-[#00D2FF]/50 transition-all duration-300">
              <ImageSlotWrapper
                slotId="bts-set-1"
                title="BTS: Set Nocturno Anamórfico"
                aspectRatio="aspect-video"
                placeholderText="img"
                showViewfinderMarks={true}
                viewfinderTopLeft="BTS 01 • BOG"
                viewfinderTopRight="5600K"
                customOverlay={
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                    <div className="text-[10px] font-mono text-[#00D2FF] uppercase">
                      01 • ILUMINACIÓN & ÓPTICA
                    </div>
                    <div className="font-bebas text-lg text-white tracking-wide">
                      SET NOCTURNO ANAMÓRFICO
                    </div>
                  </div>
                }
              />
            </div>

            {/* BTS Card 2 */}
            <div className="group rounded-xl overflow-hidden bg-[#151922] border border-white/10 hover:border-[#E5A93C]/50 transition-all duration-300">
              <ImageSlotWrapper
                slotId="bts-set-2"
                title="BTS: Construcción de Narrativa"
                aspectRatio="aspect-video"
                placeholderText="img"
                showViewfinderMarks={true}
                viewfinderTopLeft="BTS 02 • STUDIO"
                viewfinderTopRight="TAKE 04"
                customOverlay={
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                    <div className="text-[10px] font-mono text-[#E5A93C] uppercase">
                      02 • DIRECCIÓN ACTORAL
                    </div>
                    <div className="font-bebas text-lg text-white tracking-wide">
                      CONSTRUCCIÓN DE NARRATIVA
                    </div>
                  </div>
                }
              />
            </div>

            {/* BTS Card 3 */}
            <div className="group rounded-xl overflow-hidden bg-[#151922] border border-white/10 hover:border-[#00D2FF]/50 transition-all duration-300">
              <ImageSlotWrapper
                slotId="bts-set-3"
                title="BTS: Post-Producción & Color"
                aspectRatio="aspect-video"
                placeholderText="img"
                showViewfinderMarks={true}
                viewfinderTopLeft="BTS 03 • SUITE"
                viewfinderTopRight="DAVINCI"
                customOverlay={
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                    <div className="text-[10px] font-mono text-[#00D2FF] uppercase">
                      03 • ETALONAJE DIGITAL
                    </div>
                    <div className="font-bebas text-lg text-white tracking-wide">
                      POST-PRODUCCIÓN & COLOR
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </div>

        {/* Section Bottom Banner (from Image 1) */}
        <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#12151D] via-[#1A202C] to-[#12151D] border border-white/10 text-center space-y-4">
          <span className="text-xs font-mono text-[#E5A93C] uppercase tracking-widest">
            ¿TIENES UNA CANCIÓN LISTA?
          </span>
          <h3 className="font-bebas text-3xl sm:text-5xl text-white tracking-wide max-w-2xl mx-auto">
            CONSTRUYAMOS TU PRÓXIMO <span className="text-[#00D2FF]">UNIVERSO VISUAL</span>
          </h3>
          <p className="font-poppins text-xs sm:text-sm text-[#A0AAB8] max-w-xl mx-auto">
            Cuéntanos el concepto de tu lanzamiento musical o producción audiovisual y llevemos tu música al lenguaje de la pantalla grande.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href="#contacto"
              className="px-6 py-3 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              COTIZAR PROYECTO
            </a>
            <a
              href="#galeria"
              className="px-6 py-3 rounded bg-white/5 hover:bg-white/10 text-white border border-white/10 font-gothic font-bold text-xs tracking-wider uppercase transition-all"
            >
              EXPLORAR GALERÍA
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
