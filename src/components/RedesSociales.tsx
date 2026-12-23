import React from 'react';
// Logos tomados de la librería react-icons
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from 'react-icons/fa6';
import { REDES } from '../config/sitio';

const lista = [
  { nombre: 'Instagram', url: REDES.instagram, Icono: FaInstagram, color: 'hover:text-[#E1306C] hover:border-[#E1306C] active:text-[#E1306C]' },
  { nombre: 'Facebook', url: REDES.facebook, Icono: FaFacebookF, color: 'hover:text-[#4A9BFF] hover:border-[#4A9BFF] active:text-[#4A9BFF]' },
  { nombre: 'YouTube', url: REDES.youtube, Icono: FaYoutube, color: 'hover:text-[#FF4444] hover:border-[#FF4444] active:text-[#FF4444]' },
  { nombre: 'TikTok', url: REDES.tiktok, Icono: FaTiktok, color: 'hover:text-[#25F4EE] hover:border-[#25F4EE] active:text-[#25F4EE]' },
];

export const RedesSociales: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ul className={`flex items-center gap-3 ${className}`}>
    {lista.filter((r) => r.url).map(({ nombre, url, Icono, color }) => (
      <li key={nombre}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${nombre} de 974 Producciones`}
          title={nombre}
          className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/15 bg-white/5 text-white/70 transition-colors ${color}`}
        >
          <Icono className="w-[18px] h-[18px]" aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);
