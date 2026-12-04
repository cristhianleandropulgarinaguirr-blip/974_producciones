import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BackgroundWrapper } from './components/BackgroundWrapper';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { ScrollToTop } from './components/ScrollToTop';

// Cada página del sitio
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <BackgroundWrapper>
        {/* Al cambiar de página, sube al inicio */}
        <ScrollToTop />

        {/* Menú superior (aparece en todas las páginas) */}
        <Header />

        {/* Aquí se muestra la página según la dirección (URL) */}
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quienes-somos" element={<AboutPage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/galeria" element={<GalleryPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            {/* Cualquier dirección que no exista vuelve al inicio */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Pie de página (aparece en todas las páginas) */}
        <Footer />

        {/* Botón flotante de WhatsApp */}
        <WhatsAppWidget />
      </BackgroundWrapper>
    </BrowserRouter>
  );
}
