import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { RedesSociales } from './RedesSociales';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07090D] border-t border-white/10 text-[#D5DBE5] pt-16 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div className="space-y-2 max-w-sm">
            <Link to="/" className="inline-block group">
              <span className="font-bebas text-[8vw] sm:text-4xl text-white tracking-wider group-hover:text-[#00D2FF] transition-colors">
                974<span className="text-[#00D2FF]">PRODUCCIONES</span>
              </span>
            </Link>
            <p className="font-poppins text-xs text-[#C3CBD8] leading-relaxed">
              Productora audiovisual y cinematográfica independiente con base en Bogotá, Colombia. Dirección de arte, videoclips y universos visuales con carácter.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-montserrat font-semibold tracking-wider uppercase">
            <Link to="/" className="text-white hover:text-[#00D2FF] transition-colors">
              Inicio
            </Link>
            <Link to="/quienes-somos" className="text-white hover:text-[#00D2FF] transition-colors">
              Quiénes Somos
            </Link>
            <Link to="/servicios" className="text-white hover:text-[#00D2FF] transition-colors">
              Servicios
            </Link>
            <Link to="/contacto" className="text-white hover:text-[#00D2FF] transition-colors">
              Contacto
            </Link>
          </div>

          <RedesSociales />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#C3CBD8]">
          <div>
            © {new Date().getFullYear()} 974 Producciones. Todos los derechos reservados. Bogotá, Colombia.
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[11px] text-[#D5DBE5] text-center sm:text-right">
              VIDEOS MUSICALES • FOTOGRAFÍA PARA ARTISTAS • EDICIÓN CON ESTILO 974 • ARTE VISUAL
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded bg-white/5 hover:bg-white/10 text-white transition-colors"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
