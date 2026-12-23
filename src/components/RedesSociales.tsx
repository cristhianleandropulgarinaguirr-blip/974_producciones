import React from 'react';
// Logos tomados de la librería react-icons
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from 'react-icons/fa6';
import { REDES } from '../config/sitio';

const lista = [
  { nombre: 'Instagram', url: REDES.instagram, Icono: FaInstagram, color: 'bg-[linear-gradient(45deg,#F58529,#DD2A7B_50%,#8134AF_75%,#515BD4)]' },
  { nombre: 'Facebook', url: REDES.facebook, Icono: FaFacebookF, color: 'bg-[#1877F2]' },
  { nombre: 'YouTube', url: REDES.youtube, Icono: FaYoutube, color: 'bg-[#FF0000]' },
  { nombre: 'TikTok', url: REDES.tiktok, Icono: FaTiktok, color: 'bg-black ring-1 ring-white/40 [&>svg]:[filter:drop-shadow(-1.5px_-1px_0_#25F4EE)_drop-shadow(1.5px_1px_0_#FE2C55)]' },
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
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100 active:opacity-100 ${color}`}
        >
          <Icono className="w-[18px] h-[18px]" aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);
