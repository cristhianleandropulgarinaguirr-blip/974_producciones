import React from 'react';
import { Camera } from 'lucide-react';
import { imagenes } from '../config/imagenes';

// Marco con estilo "cámara de cine" que muestra una imagen.
// La imagen NO se escribe aquí: se busca en  src/config/imagenes.ts  usando slotId.

interface ImageSlotWrapperProps {
  slotId: string; // nombre del espacio, definido en config/imagenes.ts
  title: string; // texto alternativo (accesibilidad y SEO)
  aspectRatio?: string; // ej. "aspect-video", "aspect-[4/5]"
  className?: string;
  showViewfinderMarks?: boolean;
  viewfinderTopLeft?: string;
  viewfinderTopRight?: string;
  customOverlay?: React.ReactNode;
  placeholderText?: string;
  fit?: 'cover' | 'contain';
}

export const ImageSlotWrapper: React.FC<ImageSlotWrapperProps> = ({
  slotId,
  title,
  aspectRatio = 'aspect-video',
  className = '',
  showViewfinderMarks = true,
  viewfinderTopLeft,
  viewfinderTopRight,
  customOverlay,
  placeholderText = 'img',
  fit = 'cover',
}) => {
  const imagen = imagenes[slotId];

  return (
    <div
      className={`relative group overflow-hidden bg-[#12151D] border border-white/10 rounded-lg select-none transition-all duration-300 ${aspectRatio} ${className}`}
      data-slot-id={slotId}
      title={title}
    >
      {imagen ? (
        <img
          src={imagen}
          alt={title}
          loading="lazy"
          decoding="async"
          className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-700 group-hover:scale-105`}
        />
      ) : (
        // Si el espacio no tiene imagen asignada, se muestra este marcador
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#181C26] to-[#0D1017]">
          <div className="px-3 py-1 rounded bg-[#0A0C10]/80 border border-white/15 text-xs text-[#A0AAB8] font-mono flex items-center gap-1.5 tracking-wider">
            <Camera className="w-3.5 h-3.5 text-[#00D2FF]" />
            <span>{placeholderText}</span>
          </div>
        </div>
      )}

      {showViewfinderMarks && (
        <div className="absolute inset-0 pointer-events-none p-3 flex flex-col justify-between z-10">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#47D6FF]/80 uppercase tracking-wider">
            <span>{viewfinderTopLeft || '4K RAW • 24FPS'}</span>
            <span className="flex items-center gap-1 text-[#FAB005]">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              {viewfinderTopRight || 'REC [•]'}
            </span>
          </div>
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/20" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-white/20" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-white/20" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/20" />
        </div>
      )}

      {customOverlay && <div className="absolute inset-0 z-20 pointer-events-none">{customOverlay}</div>}
    </div>
  );
};
