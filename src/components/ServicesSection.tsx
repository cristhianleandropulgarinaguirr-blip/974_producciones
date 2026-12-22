import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, Sparkles, ShoppingBag, Share2, Check, ArrowRight, Layers, Cpu, CheckCircle2 } from 'lucide-react';
import { ImageSlotWrapper } from './ImageSlotWrapper';

export const ServicesSection: React.FC = () => {
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'A' | 'B' | 'C' | 'D'>('all');

  return (
    <section id="servicios" className="py-20 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 text-xs font-mono tracking-widest uppercase">
            <span>PORTAFOLIO DE PRODUCCIÓN INTEGRAL</span>
          </div>

          <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
            NUESTROS <span className="text-[#00D2FF]">SERVICIOS</span>
          </h2>

          <p className="font-poppins text-sm sm:text-base text-[#D5DBE5] font-light">
            Soluciones audiovisuales integrales desde la concepción conceptual hasta el máster final en 4K.
          </p>

          {/* Quick Filter Pill Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setActiveCategoryTab('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                activeCategoryTab === 'all'
                  ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.4)]'
                  : 'bg-white/5 text-[#D5DBE5] hover:text-white border border-white/10'
              }`}
            >
              TODAS LAS CATEGORÍAS
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryTab('A')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                activeCategoryTab === 'A'
                  ? 'bg-[#00D2FF] text-black shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                  : 'bg-white/5 text-[#D5DBE5] hover:text-white border border-white/10'
              }`}
            >
              CAT. A: PRODUCCIÓN A/V
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryTab('B')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                activeCategoryTab === 'B'
                  ? 'bg-[#E5A93C] text-black shadow-[0_0_15px_rgba(229,169,60,0.4)]'
                  : 'bg-white/5 text-[#D5DBE5] hover:text-white border border-white/10'
              }`}
            >
              CAT. B: DIRECCIÓN CREATIVA
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryTab('C')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                activeCategoryTab === 'C'
                  ? 'bg-[#00D2FF] text-black shadow-[0_0_15px_rgba(0,210,255,0.4)]'
                  : 'bg-white/5 text-[#D5DBE5] hover:text-white border border-white/10'
              }`}
            >
              CAT. C: E-COMMERCE & MERCH
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryTab('D')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                activeCategoryTab === 'D'
                  ? 'bg-[#E5A93C] text-black shadow-[0_0_15px_rgba(229,169,60,0.4)]'
                  : 'bg-white/5 text-[#D5DBE5] hover:text-white border border-white/10'
              }`}
            >
              CAT. D: ESTRATEGIA DIGITAL
            </button>
          </div>
        </div>

        {/* 4 Interactive Service Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CATEGORÍA A: Producción Audiovisual Principal */}
          {(activeCategoryTab === 'all' || activeCategoryTab === 'A') && (
            <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#00D2FF]/50 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between shadow-xl group">
              <div className="space-y-6">
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/30 group-hover:scale-105 transition-transform">
                      <Film className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-[#00D2FF] uppercase tracking-wider font-semibold">
                        CATEGORÍA A • PILAR CORE
                      </div>
                      <h3 className="font-bebas text-3xl text-white tracking-wide">
                        PRODUCCIÓN AUDIOVISUAL PRINCIPAL
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#9AA4B2] px-2 py-1 rounded bg-black/40 border border-white/5">
                    01
                  </span>
                </div>

                {/* Mockup wrapper slot */}
                <div className="relative rounded-xl overflow-hidden bg-black/50 border border-white/10">
                  <ImageSlotWrapper
                    slotId="service-a"
                    title="Mockup Cat. A: Producción Audiovisual"
                    aspectRatio="aspect-video"
                    placeholderText="img"
                    showViewfinderMarks={true}
                    viewfinderTopLeft="4K DCI • CINE RAW"
                    viewfinderTopRight="CÁMARA FX6"
                    customOverlay={
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                        <span className="text-[10px] font-mono text-[#00D2FF] uppercase">
                          MOCKUP • RODAJE & SET VIDEOCLIP
                        </span>
                      </div>
                    }
                  />
                </div>

                {/* Exact Services List */}
                <div className="space-y-4 pt-2">
                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#00D2FF] shrink-0" />
                      <span>VIDEOCLIPS MUSICALES</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Desarrollo integral de videos musicales con narrativa propia, lenguaje cinematográfico y altos estándares artísticos.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#00D2FF] shrink-0" />
                      <span>COBERTURA AUDIOVISUAL</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Registro profesional en video y fotografía de presentaciones en vivo, sesiones en estudio, rodajes tras bambalinas (behind the scenes) y eventos.
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Master 4K DCI
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Grabación Multicámara
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Sesiones de Estudio Acústico
                  </span>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#9AA4B2]">FULL FILM WORKFLOW</span>
                <a
                  href="#contacto"
                  className="text-xs font-montserrat font-bold text-[#00D2FF] hover:underline flex items-center gap-1.5"
                >
                  <span>COTIZAR CATEGORÍA A</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* CATEGORÍA B: Dirección Creativa y Desarrollo de Marca */}
          {(activeCategoryTab === 'all' || activeCategoryTab === 'B') && (
            <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#E5A93C]/50 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between shadow-xl group">
              <div className="space-y-6">
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/30 group-hover:scale-105 transition-transform">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-[#E5A93C] uppercase tracking-wider font-semibold">
                        CATEGORÍA B • ESTRATÉGICO
                      </div>
                      <h3 className="font-bebas text-3xl text-white tracking-wide">
                        DIRECCIÓN CREATIVA Y DESARROLLO DE MARCA
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#9AA4B2] px-2 py-1 rounded bg-black/40 border border-white/5">
                    02
                  </span>
                </div>

                {/* Mockup wrapper slot */}
                <div className="relative rounded-xl overflow-hidden bg-black/50 border border-white/10">
                  <ImageSlotWrapper
                    slotId="service-b"
                    title="Mockup Cat. B: Dirección Creativa & Marca"
                    aspectRatio="aspect-video"
                    placeholderText="img"
                    showViewfinderMarks={true}
                    viewfinderTopLeft="MOODBOARD 360°"
                    viewfinderTopRight="ART CONCEPT"
                    customOverlay={
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                        <span className="text-[10px] font-mono text-[#E5A93C] uppercase">
                          MOCKUP • PORTADA ÁLBUM & BRANDING
                        </span>
                      </div>
                    }
                  />
                </div>

                {/* Exact Services List */}
                <div className="space-y-4 pt-2">
                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#E5A93C] shrink-0" />
                      <span>DIRECCIÓN CREATIVA</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Conceptualización y supervisión del universo estético de tu lanzamiento o era musical.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#E5A93C] shrink-0" />
                      <span>DESARROLLO VISUAL DE ARTISTAS</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Definición de estilismo, propuesta de personajes y atmósfera gráfica para consolidar tu propuesta artística.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#E5A93C] shrink-0" />
                      <span>FOTOGRAFÍA ARTÍSTICA</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Sesiones fotográficas conceptuales para portadas de sencillos/álbumes, prensa y material editorial.
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Portadas de Álbum y EP
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Identidad Visual 360°
                  </span>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#9AA4B2]">BRAND UNIVERSE</span>
                <a
                  href="#contacto"
                  className="text-xs font-montserrat font-bold text-[#E5A93C] hover:underline flex items-center gap-1.5"
                >
                  <span>COTIZAR CATEGORÍA B</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* CATEGORÍA C: Fotografía de Producto y E-commerce */}
          {(activeCategoryTab === 'all' || activeCategoryTab === 'C') && (
            <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#00D2FF]/50 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between shadow-xl group">
              <div className="space-y-6">
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/30 group-hover:scale-105 transition-transform">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-[#00D2FF] uppercase tracking-wider font-semibold">
                        CATEGORÍA C • HIGH DEFINITION
                      </div>
                      <h3 className="font-bebas text-3xl text-white tracking-wide">
                        FOTOGRAFÍA DE PRODUCTO Y E-COMMERCE
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#9AA4B2] px-2 py-1 rounded bg-black/40 border border-white/5">
                    03
                  </span>
                </div>

                {/* Mockup wrapper slot */}
                <div className="relative rounded-xl overflow-hidden bg-black/50 border border-white/10">
                  <ImageSlotWrapper
                    slotId="service-c"
                    title="Mockup Cat. C: Fotografía E-commerce & Merch"
                    aspectRatio="aspect-video"
                    placeholderText="img"
                    showViewfinderMarks={true}
                    viewfinderTopLeft="HIGH RES • STILLS"
                    viewfinderTopRight="CATÁLOGO 2025"
                    customOverlay={
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                        <span className="text-[10px] font-mono text-[#00D2FF] uppercase">
                          MOCKUP • MERCHANDISING & VINILOS
                        </span>
                      </div>
                    }
                  />
                </div>

                {/* Exact Services List */}
                <div className="space-y-4 pt-2">
                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#00D2FF] shrink-0" />
                      <span>FOTOGRAFÍA E-COMMERCE & MERCHANDISING</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Captura profesional de alta calidad para tiendas virtuales, catálogos y plataformas e-commerce (ropa, vinilos, CD, accesorios y productos oficiales de la marca o del artista) con iluminación y encuadres enfocados en la conversión y la identidad visual.
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Lookbooks Urbanos
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Campañas de Indumentaria
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Medium Format Stills
                  </span>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#9AA4B2]">CONVERSION & STYLE</span>
                <a
                  href="#contacto"
                  className="text-xs font-montserrat font-bold text-[#00D2FF] hover:underline flex items-center gap-1.5"
                >
                  <span>COTIZAR CATEGORÍA C</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* CATEGORÍA D: Estrategia y Contenido para Lanzamientos */}
          {(activeCategoryTab === 'all' || activeCategoryTab === 'D') && (
            <div className="rounded-2xl bg-[#131720]/90 border border-white/10 hover:border-[#E5A93C]/50 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between shadow-xl group">
              <div className="space-y-6">
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/30 group-hover:scale-105 transition-transform">
                      <Share2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-[#E5A93C] uppercase tracking-wider font-semibold">
                        CATEGORÍA D • VIRAL REACH
                      </div>
                      <h3 className="font-bebas text-3xl text-white tracking-wide">
                        ESTRATEGIA Y CONTENIDO PARA LANZAMIENTOS
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#9AA4B2] px-2 py-1 rounded bg-black/40 border border-white/5">
                    04
                  </span>
                </div>

                {/* Mockup wrapper slot */}
                <div className="relative rounded-xl overflow-hidden bg-black/50 border border-white/10">
                  <ImageSlotWrapper
                    slotId="service-d"
                    title="Mockup Cat. D: Estrategia y Contenido para Lanzamientos"
                    aspectRatio="aspect-video"
                    placeholderText="img"
                    showViewfinderMarks={true}
                    viewfinderTopLeft="VERTICAL 9:16"
                    viewfinderTopRight="HYPE ENGINE"
                    customOverlay={
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                        <span className="text-[10px] font-mono text-[#E5A93C] uppercase">
                          MOCKUP • TEASERS, REELS & EPK
                        </span>
                      </div>
                    }
                  />
                </div>

                {/* Exact Services List */}
                <div className="space-y-4 pt-2">
                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#E5A93C] shrink-0" />
                      <span>TEASERS Y AVANCES</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Piezas cortas diseñadas para generar expectativa (hype) previa al estreno de un sencillo o proyecto audiovisual.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#E5A93C] shrink-0" />
                      <span>CONTENIDO PARA REDES SOCIALES</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Captura y edición de videos optimizados en formato vertical (Reels, TikTok, Shorts) para maximizar el alcance en plataformas digitales.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-black/30 border border-white/5 space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-gothic font-bold text-sm tracking-wide">
                      <Check className="w-4 h-4 text-[#E5A93C] shrink-0" />
                      <span>PRESS KIT ELECTRÓNICO (EPK)</span>
                    </div>
                    <p className="font-poppins text-xs text-[#D5DBE5] pl-6 leading-relaxed">
                      Dossier audiovisual y fotográfico profesional para presentar tu proyecto a medios de comunicación, sellos discográficos, curadores y festivales.
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Campañas Pre-Save & Singles
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#D5DBE5]">
                    Multiplatform Deploy
                  </span>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#9AA4B2]">HYPE CAMPAIGNS</span>
                <a
                  href="#contacto"
                  className="text-xs font-montserrat font-bold text-[#E5A93C] hover:underline flex items-center gap-1.5"
                >
                  <span>COTIZAR CATEGORÍA D</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Technical Gear / Production Standard Box (from Image 5) */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-[#151922]/80 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF] uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                <span>ARSENAL TÉCNICO • RODAJE & POSTPRODUCCIÓN</span>
              </div>
              <h4 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
                ESTÁNDAR CINE & COLOR
              </h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 flex-1 lg:max-w-3xl">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-center">
                <div className="font-mono text-xs font-bold text-white">RED KOMODO</div>
                <div className="text-[10px] font-mono text-[#9AA4B2]">6K RAW CINE</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-center">
                <div className="font-mono text-xs font-bold text-white">SONY FX6</div>
                <div className="text-[10px] font-mono text-[#9AA4B2]">4K 120P DCI</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-center">
                <div className="font-mono text-xs font-bold text-white">ATLAS ANAMORPHIC</div>
                <div className="text-[10px] font-mono text-[#9AA4B2]">ORION 2X</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-center">
                <div className="font-mono text-xs font-bold text-white">APUTURE LIGHTING</div>
                <div className="text-[10px] font-mono text-[#9AA4B2]">RGBWW PRO</div>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-center col-span-2 sm:col-span-1">
                <div className="font-mono text-xs font-bold text-[#E5A93C]">DAVINCI RESOLVE</div>
                <div className="text-[10px] font-mono text-[#9AA4B2]">STUDIO SUITE</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Bottom Quote Banner */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#00D2FF]/10 via-[#151922] to-[#E5A93C]/10 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <div className="text-xs font-mono text-[#00D2FF] uppercase tracking-wider">
              ¿TIENES UN PROYECTO EN MENTE?
            </div>
            <h4 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mt-0.5">
              DISEÑAMOS PRESUPUESTOS Y PLANES A LA MEDIDA DE TU PRODUCCIÓN
            </h4>
          </div>

          <Link
            to="/contacto"
            className="px-6 py-3.5 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shrink-0 shadow-[0_0_20px_rgba(0,210,255,0.4)]"
          >
            SOLICITAR COTIZACIÓN PERSONALIZADA ⚡
          </Link>
        </div>
      </div>
    </section>
  );
};
