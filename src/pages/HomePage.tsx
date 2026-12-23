import React from 'react';
import { Hero } from '../components/Hero';
import { enlaceWhatsApp } from '../config/sitio';

export const HomePage: React.FC = () => {
  const handleOpenWhatsApp = () => {
    window.open(enlaceWhatsApp(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn">
      {/* 1. Hero Principal con Portada, Métricas y Lanzamientos Destacados */}
      <Hero onOpenWhatsApp={handleOpenWhatsApp} />

    </div>
  );
};
