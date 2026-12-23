import { enlaceWhatsApp } from '../config/sitio';
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';
import { RedesSociales } from '../components/RedesSociales';

export const ContactPage: React.FC = () => {
  const handleDirectWhatsApp = (customText?: string) => {
    window.open(enlaceWhatsApp(customText), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 relative overflow-hidden animate-fadeIn">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00D2FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-[#E5A93C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#C3CBD8] mb-6">
          <Link to="/" className="hover:text-[#00D2FF] transition-colors">
            INICIO
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/75" />
          <span className="text-[#00D2FF] uppercase font-semibold">CONTACTO</span>
        </div>
      </div>

      {/* Main Contact Section */}
      <ContactSection onDirectWhatsApp={handleDirectWhatsApp} />

      {/* Bottom Route Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12">
        <div className="p-8 rounded-2xl bg-[#131720]/90 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono text-[#00D2FF] uppercase tracking-wider">
              REDES & COMUNIDAD
            </span>
            <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
              SIGUE EL DÍA A DÍA EN NUESTRO SET
            </h3>
            <p className="font-poppins text-xs text-[#D5DBE5]">
              Publicamos adelantos exclusivos de rodajes, color grading y lanzamientos en Bogotá.
            </p>
            <RedesSociales className="pt-3 justify-center sm:justify-start" />
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/servicios"
              className="px-5 py-2.5 rounded bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(0,210,255,0.4)]"
            >
              VER SERVICIOS →
            </Link>
            <Link
              to="/"
              className="px-5 py-2.5 rounded bg-white/5 hover:bg-white/10 text-white border border-white/10 font-gothic font-bold text-xs tracking-wider uppercase transition-all"
            >
              VOLVER AL INICIO
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
