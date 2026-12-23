import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { imagenes } from '../config/imagenes';
import { REDES } from '../config/sitio';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'INICIO', path: '/' },
    { id: 'quienes-somos', label: 'QUIÉNES SOMOS', path: '/quienes-somos' },
    { id: 'servicios', label: 'SERVICIOS', path: '/servicios' },
    { id: 'contacto', label: 'CONTACTO', path: '/contacto' },
  ];

  const logoCustomImage = imagenes['logo-brand'];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0C10]/95 backdrop-blur-md py-3 border-b border-white/10 shadow-2xl'
          : 'bg-gradient-to-b from-[#0A0C10]/95 via-[#0A0C10]/75 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo 974 Producciones (Left) */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="974 Producciones Inicio"
          >
            {logoCustomImage ? (
              <img
                src={logoCustomImage}
                alt="974 Producciones Logo"
                className="h-9 sm:h-10 w-auto object-contain max-w-[160px]"
              />
            ) : (
              /* Stylized brand emblem */
              <div className="relative flex items-center">
                <span className="font-bebas text-3xl sm:text-4xl tracking-wider text-[#D7C3B9] transition-all duration-300 group-hover:text-[#00D2FF] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  974
                </span>
                <span className="ml-2 text-[9px] font-mono tracking-widest text-[#D7C3B9]/80 uppercase hidden sm:inline-block">
                  PRODUCCIONES
                </span>
              </div>
            )}
          </Link>

        </div>

        {/* Desktop Navigation Links with Neon Glow Effect */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación Principal">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.id}
                to={item.path}
                className={`font-montserrat text-xs tracking-[0.14em] uppercase font-semibold transition-all duration-200 neon-glow relative py-1 ${
                  isActive ? 'text-[#00D2FF] neon-glow-active' : 'text-[#D5DBE5] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00D2FF] shadow-[0_0_8px_#00D2FF]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Side: Redes Sociales */}
        <div className="hidden md:flex items-center gap-4">
          {REDES.instagram && (
          <a
            href={REDES.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-[#D5DBE5] hover:text-[#00D2FF] hover:bg-white/5 transition-colors"
            aria-label="Instagram de 974 Producciones"
          >
            <Instagram className="w-4 h-4" />
          </a>
          )}
          {REDES.facebook && (
          <a
            href={REDES.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-[#D5DBE5] hover:text-[#00D2FF] hover:bg-white/5 transition-colors"
            aria-label="Facebook de 974 Producciones"
          >
            <Facebook className="w-4 h-4" />
          </a>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-white hover:text-[#00D2FF] focus:outline-none"
            aria-label="Abrir Menú de Navegación"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D1017]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all duration-300 animate-fadeIn">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-montserrat text-sm tracking-[0.14em] uppercase font-semibold py-2 border-b border-white/5 transition-colors ${
                    isActive ? 'text-[#00D2FF]' : 'text-[#D5DBE5] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {REDES.instagram && (
              <a
                href={REDES.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 text-[#D5DBE5] hover:text-[#00D2FF]"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              )}
              {REDES.facebook && (
              <a
                href={REDES.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 text-[#D5DBE5] hover:text-[#00D2FF]"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
