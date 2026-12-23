import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { servicios } from '../config/servicios';
import { imagenes } from '../config/imagenes';

type Servicio = (typeof servicios)[number];

export const ServicesSection: React.FC = () => {
  const [abierto, setAbierto] = useState<Servicio | null>(null);

  // Con la ficha abierta: Esc la cierra y el fondo no se desplaza
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(null);
    window.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
    };
  }, [abierto]);

  return (
    <section id="servicios" className="pb-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <header className="mb-12 pb-6 border-b border-white/10 max-w-2xl space-y-3">
          <h1 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
            974 <span className="text-white/40" aria-hidden="true">|</span> <span className="text-[#E5A93C]">SERVICIOS</span>
          </h1>
          <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">
            974 Videos musicales & fotografía para artistas; soluciones audiovisuales para artistas musicales que creen e invierten en su propio talento.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setAbierto(s)}
              className="text-left rounded-xl overflow-hidden bg-[#151922]/90 border border-white/10 hover:border-[#00D2FF]/60 transition-colors flex flex-col"
            >
              <img src={imagenes[s.id]} alt="" loading="lazy" className={`w-full aspect-video ${s.id === 'servicio-2' ? 'object-contain bg-white' : 'object-cover'}`} />
              <span className="p-5 flex-1 block space-y-2">
                <span className="block font-bebas text-2xl text-white tracking-wide leading-tight">{s.titulo}</span>
                <span className="font-poppins text-xs text-[#D5DBE5] line-clamp-2 leading-relaxed">{s.descripcion}</span>
              </span>
              <span className="px-5 py-3 border-t border-white/10 bg-black/30 flex justify-between text-xs">
                <span className="font-mono text-[#E5A93C]">974Producciones</span>
                <span className="font-montserrat font-bold text-[#00D2FF]">Ver ficha</span>
              </span>
            </button>
          ))}
        </div>

        {/* High Impact Statistics Banner (from Image 7) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/10 text-center">
          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-2xl sm:text-4xl text-[#00D2FF] tracking-wider">
              40
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              PRODUCCIONES
            </div>
            <div className="text-[11px] font-poppins text-[#9AA4B2] mt-0.5">
              Videos musicales y sesiones fotográficas profesionales.
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-2xl sm:text-4xl text-[#E5A93C] tracking-wider">
              FULL HD / 4K
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              ALTA DEFINICIÓN
            </div>
            <div className="text-[11px] font-poppins text-[#9AA4B2] mt-0.5">
              Colorización cinematográfica.
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-2xl sm:text-4xl text-white tracking-wider">
              EN CRECIMIENTO
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              AUDIENCIA
            </div>
            <div className="text-[11px] font-poppins text-[#9AA4B2] mt-0.5">
              Construyendo comunidad proyecto a proyecto
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#131720] border border-white/5">
            <div className="font-bebas text-2xl sm:text-4xl text-[#00D2FF] tracking-wider">
              1 A 1
            </div>
            <div className="font-gothic text-xs text-white uppercase font-bold tracking-wider mt-1">
              TRATO DIRECTO
            </div>
            <div className="text-[11px] font-poppins text-[#9AA4B2] mt-0.5">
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
              LLEVAMOS TU MÚSICA A LAS PANTALLAS DEL MUNDO
            </h3>
            <p className="font-poppins text-xs text-[#D5DBE5]">
              Agenda una llamada con el equipo de 974Producciones y descubriremos juntos un plan de rodaje especializado para cada artista, canción y género musical.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              to="/contacto"
              className="px-6 py-3 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              COTIZAR PRODUCCIÓN
            </Link>
          </div>
        </div>
      </div>


      {abierto && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" onClick={() => setAbierto(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={abierto.titulo}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#12151D] border border-white/20 rounded-xl p-6 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-bebas text-3xl text-white tracking-wide leading-tight">{abierto.titulo}</h2>
              <button type="button" onClick={() => setAbierto(null)} className="text-white/70 hover:text-white p-1" aria-label="Cerrar ficha">✕</button>
            </div>
            {/* object-contain: la foto se ve completa, sin recortes */}
            <img src={imagenes[abierto.id]} alt={abierto.titulo} className="w-full max-h-[50vh] object-contain rounded-lg bg-black" />
            <p className="font-poppins text-sm text-[#D5DBE5] leading-relaxed">{abierto.descripcion}</p>
            <div className="p-3 rounded bg-black/40 text-xs font-mono space-y-1">
              <div className="text-[#D5DBE5]">Locación: {abierto.locacion}</div>
              <div className="text-[#E5A93C]">Créditos: {abierto.creditos}</div>
            </div>
            <Link to="/contacto" className="inline-block px-4 py-2 text-xs bg-[#00D2FF] text-black font-semibold rounded">
              Cotizar proyecto similar
            </Link>
          </div>
        </div>
      ,
        document.body
      )}
    </section>
  );
};
