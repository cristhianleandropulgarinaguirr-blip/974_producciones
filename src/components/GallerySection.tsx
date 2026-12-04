import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Eye, Film, Sparkles, Filter, ExternalLink, ArrowRight } from 'lucide-react';
import { ImageSlotWrapper } from './ImageSlotWrapper';
import { GalleryProject } from '../types';

const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'gallery-1',
    title: 'SESIÓN MICRÓFONO & URBAN RECORD',
    category: 'videoclips',
    categoryLabel: 'VIDEOCLIPS',
    tagline: 'Bogotá Centro',
    subGenre: 'Hip-Hop & Soul Acústico',
    location: 'Bogotá, D.C.',
    description: 'Grabación de videoclip en interior de estudio acústico con iluminación suave y planos detalle de instrumentación analógica.',
    credits: 'Dirección: René Mahecha | Color: DaVinci ACES',
    actionText: 'Ver Ficha',
    mockupSlotId: 'gallery-1',
    formatBadge: '4K DCI • 24 FPS',
    year: '2025',
  },
  {
    id: 'gallery-2',
    title: 'MICELIO COLLECTIVE CREW',
    category: 'art-direction',
    categoryLabel: 'DIRECCIÓN DE ARTE',
    tagline: 'Chapinero Underground',
    subGenre: 'Colectivo Musical & Arte',
    location: 'Bogotá, D.C.',
    description: 'Desarrollo conceptual de vestuario, estilismo y composición cromática en locación semi-industrial con atmósferas frías.',
    credits: 'Arte: 974 Crew | Iluminación: Aputure RGBWW',
    actionText: 'Ver Concepto',
    mockupSlotId: 'gallery-2',
    formatBadge: 'ART DIRECTION',
    year: '2025',
  },
  {
    id: 'gallery-3',
    title: 'RIMAS & TAKE 01',
    category: 'artist-photo',
    categoryLabel: 'FOTOGRAFÍA DE ARTISTA',
    tagline: 'Teusaquillo',
    subGenre: 'Trap Editorial',
    location: 'Bogotá, D.C.',
    description: 'Sesión de prensa y portada en blanco y negro con textura de grano cinematográfico 35mm para lanzamiento de EP debut.',
    credits: 'Fotografía: René Mahecha | Medio Formato',
    actionText: 'Ver Galería',
    mockupSlotId: 'gallery-3',
    formatBadge: 'MONOCHROME 35MM',
    year: '2025',
  },
  {
    id: 'gallery-4',
    title: 'UNDERGROUND STUDIO VIBEZ',
    category: 'videoclips',
    categoryLabel: 'VIDEOCLIPS',
    tagline: 'Suba • Master Suite',
    subGenre: 'Live Session & BTS',
    location: 'Bogotá, D.C.',
    description: 'Behind the scenes de rodaje multicámara con ópticas gran angular en cabina de grabación y sala de etalonaje.',
    credits: 'Cámaras: Sony FX6 + Atlas Orion 2X',
    actionText: 'Ver Proyecto',
    mockupSlotId: 'gallery-4',
    formatBadge: 'RAW STILLS',
    year: '2024',
  },
  {
    id: 'gallery-5',
    title: 'NIGHT LIFE CREW SHOOT',
    category: 'merch',
    categoryLabel: 'STREETWEAR & MERCH',
    tagline: 'Zona Rosa Nocturna',
    subGenre: 'Lookbook Urbano & Ropa',
    location: 'Bogotá, D.C.',
    description: 'Campaña de indumentaria urbana y lookbook para artista musical con iluminación de neón callejero y flares anamórficos.',
    credits: 'Dirección Visual: 974 Studio',
    actionText: 'Ver Lookbook',
    mockupSlotId: 'gallery-5',
    formatBadge: 'NIGHT CINEMA',
    year: '2025',
  },
  {
    id: 'gallery-6',
    title: 'LOOKBOOK & MERCH 974',
    category: 'merch',
    categoryLabel: 'STREETWEAR & MERCH',
    tagline: 'Bogotá D.C. • Estudio',
    subGenre: 'E-commerce & Vinilos',
    location: 'Bogotá, D.C.',
    description: 'Fotografía de producto e-commerce en estudio con fondo infinito oscuro para vinilos, cassettes y hoodies oficiales de lanzamiento.',
    credits: 'Postproducción Digital: 974 Lab',
    actionText: 'Ver Catálogo',
    mockupSlotId: 'gallery-6',
    formatBadge: 'LOOKBOOK 2025',
    year: '2025',
  },
];

export const GallerySection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedProjectModal, setSelectedProjectModal] = useState<GalleryProject | null>(null);

  const filteredProjects =
    selectedFilter === 'all'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <section id="galeria" className="py-20 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF] tracking-widest uppercase mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
              <span>PORTAFOLIO RECIENTE / EDICIÓN 2025</span>
            </div>
            <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
              GALERÍA DE <span className="text-[#E5A93C]">PRODUCCIONES</span>
            </h2>
            <p className="font-poppins text-xs sm:text-sm text-[#A0AAB8] mt-1 max-w-2xl">
              Narrativas visuales sin concesiones. Una selección curada de nuestros proyectos de videoclips, dirección de arte, moda streetwear y sesiones underground en Bogotá.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                selectedFilter === 'all'
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/5 text-[#A0AAB8] hover:text-white border border-white/10'
              }`}
            >
              TODOS
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('videoclips')}
              className={`px-3 py-1.5 rounded-lg text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                selectedFilter === 'videoclips'
                  ? 'bg-[#00D2FF] text-black shadow-md'
                  : 'bg-white/5 text-[#A0AAB8] hover:text-white border border-white/10'
              }`}
            >
              VIDEOCLIPS
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('art-direction')}
              className={`px-3 py-1.5 rounded-lg text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                selectedFilter === 'art-direction'
                  ? 'bg-[#E5A93C] text-black shadow-md'
                  : 'bg-white/5 text-[#A0AAB8] hover:text-white border border-white/10'
              }`}
            >
              DIRECCIÓN DE ARTE
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('artist-photo')}
              className={`px-3 py-1.5 rounded-lg text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                selectedFilter === 'artist-photo'
                  ? 'bg-[#00D2FF] text-black shadow-md'
                  : 'bg-white/5 text-[#A0AAB8] hover:text-white border border-white/10'
              }`}
            >
              FOTOGRAFÍA DE ARTISTA
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('merch')}
              className={`px-3 py-1.5 rounded-lg text-xs font-montserrat font-bold tracking-wider uppercase transition-all ${
                selectedFilter === 'merch'
                  ? 'bg-[#E5A93C] text-black shadow-md'
                  : 'bg-white/5 text-[#A0AAB8] hover:text-white border border-white/10'
              }`}
            >
              STREETWEAR & MERCH
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl overflow-hidden bg-[#151922]/90 border border-white/10 hover:border-[#00D2FF]/50 transition-all duration-300 group flex flex-col justify-between shadow-lg"
            >
              <div>
                {/* Media Mockup Wrapper */}
                <div className="relative">
                  <ImageSlotWrapper
                    slotId={project.mockupSlotId}
                    title={project.title}
                    aspectRatio="aspect-video"
                    placeholderText="img"
                    showViewfinderMarks={true}
                    viewfinderTopLeft={project.formatBadge}
                    viewfinderTopRight={project.year}
                  />

                  {/* Quick Inspect Button Overlay */}
                  <button
                    type="button"
                    onClick={() => setSelectedProjectModal(project)}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors"
                    aria-label={`Ver detalle de ${project.title}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-xl">
                      <Eye className="w-4 h-4" />
                    </div>
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-[#00D2FF] uppercase">{project.categoryLabel}</span>
                    <span className="text-[#5E6877]">{project.tagline}</span>
                  </div>

                  <h3 className="font-bebas text-2xl text-white tracking-wide group-hover:text-[#00D2FF] transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-poppins text-xs text-[#A0AAB8] line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-3 border-t border-white/10 bg-black/30 flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-[#E5A93C] truncate max-w-[170px]">
                  {project.subGenre}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProjectModal(project)}
                  className="font-montserrat font-bold text-[#00D2FF] hover:underline flex items-center gap-1"
                >
                  <span>{project.actionText}</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* High Impact Statistics Banner (from Image 7) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10 text-center">
          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-4xl sm:text-5xl text-[#00D2FF] tracking-wider">
              +85
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              PRODUCCIONES
            </div>
            <div className="text-[11px] font-poppins text-[#5E6877] mt-0.5">
              Videoclips y comerciales rodados
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-4xl sm:text-5xl text-[#E5A93C] tracking-wider">
              4K / 6K
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              RESOLUCIÓN RAW
            </div>
            <div className="text-[11px] font-poppins text-[#5E6877] mt-0.5">
              Flujos de color DaVinci Resolve
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-4xl sm:text-5xl text-white tracking-wider">
              EN CRECIMIENTO
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              AUDIENCIA
            </div>
            <div className="text-[11px] font-poppins text-[#5E6877] mt-0.5">
              Construyendo comunidad proyecto a proyecto
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-4xl sm:text-5xl text-[#00D2FF] tracking-wider">
              1 A 1
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              TRATO DIRECTO
            </div>
            <div className="text-[11px] font-poppins text-[#5E6877] mt-0.5">
              Acompañamiento cercano en cada etapa
            </div>
          </div>
        </div>

        {/* Section Bottom Banner (from Image 7) */}
        <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#121620] via-[#1A2230] to-[#121620] border border-[#00D2FF]/20 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1 max-w-xl">
            <div className="text-xs font-mono text-[#00D2FF] uppercase tracking-widest">
              ¿TIENES UN PROYECTO EN MENTE?
            </div>
            <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
              LLEVEMOS TU VISIÓN A LA PANTALLA GIGANTE
            </h3>
            <p className="font-poppins text-xs text-[#A0AAB8]">
              Agenda una llamada con el equipo técnico de 974 Producciones y armamos un plan de rodaje en Bogotá o cualquier locación.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              to="/contacto"
              className="px-6 py-3 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              COTIZAR PRODUCCIÓN
            </Link>
            <Link
              to="/servicios"
              className="px-6 py-3 rounded bg-white/5 hover:bg-white/10 text-white border border-white/10 font-gothic font-bold text-xs tracking-wider uppercase transition-all"
            >
              VER PAQUETES
            </Link>
          </div>
        </div>
      </div>

      {/* Modal Ficha Técnica de Proyecto */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#12151D] border border-white/20 rounded-xl p-6 max-w-xl w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono text-[#00D2FF] uppercase">
                  {selectedProjectModal.categoryLabel} • {selectedProjectModal.formatBadge}
                </span>
                <h4 className="font-bebas text-3xl text-white tracking-wide">
                  {selectedProjectModal.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
                className="text-white/60 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-white/10">
              <ImageSlotWrapper
                slotId={selectedProjectModal.mockupSlotId}
                title={selectedProjectModal.title}
                aspectRatio="aspect-video"
                placeholderText="img"
                showViewfinderMarks={true}
                viewfinderTopLeft="FICHA TÉCNICA"
                viewfinderTopRight="MASTER 4K"
              />
            </div>

            <p className="font-poppins text-xs text-[#A0AAB8] leading-relaxed">
              {selectedProjectModal.description}
            </p>

            <div className="p-3 rounded bg-black/40 border border-white/5 text-xs font-mono text-[#5E6877] flex flex-col gap-1">
              <div>Locación: {selectedProjectModal.location} ({selectedProjectModal.tagline})</div>
              <div className="text-[#E5A93C]">Créditos: {selectedProjectModal.credits}</div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Link
                to="/contacto"
                onClick={() => setSelectedProjectModal(null)}
                className="px-4 py-2 text-xs bg-[#00D2FF] text-black font-semibold rounded hover:bg-[#00B4DC]"
              >
                Cotizar Proyecto Similar
              </Link>
              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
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
