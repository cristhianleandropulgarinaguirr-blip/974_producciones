import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface Props {
  id: string;
  titulo: string;
  descripcion: string;
}

// Primero solo se muestra la miniatura; el reproductor de YouTube se carga al hacer clic.
// Así la página abre más rápido y se usa el dominio de YouTube sin cookies.
export const YouTubeCard: React.FC<Props> = ({ id, titulo, descripcion }) => {
  const [activo, setActivo] = useState(false);

  return (
    <article className="rounded-xl overflow-hidden bg-[#151922]/90 border border-white/10">
      <div className="relative aspect-video bg-black">
        {activo ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={titulo}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" onClick={() => setActivo(true)} className="group absolute inset-0 w-full h-full" aria-label={`Reproducir: ${titulo}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10">
              <span className="w-14 h-14 rounded-full bg-black/75 border border-[#00D2FF] text-[#00D2FF] flex items-center justify-center group-hover:bg-[#00D2FF] group-hover:text-black">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-5 space-y-3">
        <h3 className="font-bebas text-2xl text-white tracking-wide leading-tight">{titulo}</h3>
        <details className="font-poppins text-sm text-[#D5DBE5]">
          <summary className="cursor-pointer text-[#00D2FF] font-semibold">Ver descripción</summary>
          <p className="mt-3 whitespace-pre-line leading-relaxed">{descripcion}</p>
        </details>
      </div>
    </article>
  );
};
