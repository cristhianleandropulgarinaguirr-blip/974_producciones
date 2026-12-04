import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { enlaceWhatsApp } from '../config/sitio';

export const WhatsAppWidget: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleClick = () => {
    window.open(enlaceWhatsApp(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto select-none">
      {/* Tooltip bubble */}
      {showTooltip && (
        <div className="mb-2 px-3.5 py-2 rounded-xl bg-[#11141D] border border-[#25D366]/40 shadow-2xl flex items-center gap-2 animate-bounce">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-[#25D366] font-bold uppercase tracking-wider">
              EN LÍNEA AHORA
            </span>
            <span className="text-xs font-montserrat font-medium text-white">
              ¿Hablamos de tu rodaje?
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-white/40 hover:text-white p-0.5 ml-1"
            title="Cerrar aviso"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Button with WhatsApp Styling & Glow Pulse */}
      <button
        type="button"
        onClick={handleClick}
        className="relative group p-3.5 sm:p-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black shadow-[0_0_25px_rgba(37,211,102,0.6)] hover:shadow-[0_0_35px_rgba(37,211,102,0.9)] transition-all duration-300 transform hover:scale-110 flex items-center justify-center focus:outline-none"
        aria-label="Contactar por WhatsApp a 974 Producciones"
      >
        {/* Pulse ring animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />

        {/* WhatsApp Icon */}
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current text-white relative z-10" />
      </button>
    </div>
  );
};
