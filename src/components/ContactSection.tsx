import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, ExternalLink, Radio } from 'lucide-react';
import { ContactFormData } from '../types';
import { enlaceWhatsApp, FORM_ENDPOINT } from '../config/sitio';

interface ContactSectionProps {
  onDirectWhatsApp?: (text?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onDirectWhatsApp }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    serviceType: 'Videoclips Musicales (Cat. A)',
    projectDetails: '',
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const charCount = formData.projectDetails.length;

  // Texto que se envía con la cotización
  const construirMensaje = () =>
    `Hola 974 Producciones! Mi nombre/artista es ${formData.fullName}. Quiero cotizar: ${formData.serviceType}. Mi correo: ${formData.email}, teléfono: ${formData.phone}. Detalles del proyecto: ${formData.projectDetails}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setFormError('Por favor completa todos los campos requeridos (*)');
      return;
    }
    setFormError(null);

    // Caso 1: todavía no hay servicio de correo configurado (FORM_ENDPOINT vacío).
    // La cotización se envía por WhatsApp, que es un envío real.
    if (!FORM_ENDPOINT) {
      window.open(enlaceWhatsApp(construirMensaje()), '_blank');
      setSubmitted(true);
      return;
    }

    // Caso 2: hay servicio de correo configurado. Se envía el formulario y
    // solo se muestra "éxito" si el servicio confirma que lo recibió.
    setIsSubmitting(true);
    try {
      const respuesta = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nombre: formData.fullName,
          correo: formData.email,
          telefono: formData.phone,
          servicio: formData.serviceType,
          detalles: formData.projectDetails,
        }),
      });
      if (!respuesta.ok) throw new Error('El servicio de correo respondió con error');
      setSubmitted(true);
    } catch {
      setFormError('No pudimos enviar el formulario. Inténtalo de nuevo o escríbenos por WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendToWhatsApp = () => {
    const text = construirMensaje();
    if (onDirectWhatsApp) {
      onDirectWhatsApp(text);
    } else {
      window.open(enlaceWhatsApp(text), '_blank');
    }
  };

  return (
    <section id="contacto" className="py-20 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 pb-6 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF] tracking-widest uppercase mb-1">
            <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
            <span>DIRECT LINE • PRODUCCIÓN 2025</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide">
            CONTACTO & <span className="text-[#00D2FF]">COTIZACIONES</span>
          </h2>
          <p className="font-poppins text-xs sm:text-sm text-[#D5DBE5] mt-1 max-w-2xl">
            Hablemos de tu próximo proyecto audiovisual. Desde videoclips underground hasta producciones cinematográficas.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Columna 1: Oficina Central & Telemetría de Bogotá */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#131720]/95 border border-white/10 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#00D2FF] uppercase tracking-wider">
                    HEADQUARTERS
                  </span>
                  <h3 className="font-bebas text-3xl text-white tracking-wide">
                    CONTACTO EN BOGOTÁ
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>BAJO CITA</span>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-4">
                {/* Dirección */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 mt-0.5 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#9AA4B2] uppercase">
                      DIRECCIÓN CREATIVA
                    </div>
                    <div className="font-montserrat text-xs font-semibold text-white mt-0.5 leading-relaxed">
                      Bogotá, Colombia
                    </div>
                    <div className="text-xs text-[#D5DBE5]">                    Atención presencial y en locación bajo coordinación previa</div>
                  </div>
                </div>

                {/* Teléfono & WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/20 mt-0.5 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#9AA4B2] uppercase">
                      TELÉFONO & WHATSAPP DIRECTO
                    </div>
                    <div className="font-montserrat text-xs font-semibold text-white mt-0.5">
                      Atención por WhatsApp
                    </div>
                    <div className="text-xs text-[#D5DBE5]">                    Solicita el número de contacto al iniciar tu cotización</div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 mt-0.5 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#9AA4B2] uppercase">
                      CORREO DE PRODUCCIÓN
                    </div>
                    <div className="font-montserrat text-xs font-semibold text-white mt-0.5">
                      Contacto digital disponible bajo solicitud
                    </div>
                    <div className="text-xs text-[#D5DBE5]">                    Envíanos tu proyecto por el canal acordado</div>
                  </div>
                </div>

                {/* Horarios */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-white/5 text-[#D5DBE5] border border-white/10 mt-0.5 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#9AA4B2] uppercase">
                      DISPONIBILIDAD DE RODAJES
                    </div>
                    <div className="font-montserrat text-xs font-semibold text-white mt-0.5">
                      Horarios coordinados con cada proyecto
                    </div>
                    <div className="text-xs text-[#00D2FF]">Rodajes • Locaciones coordinadas</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Capital del Rodaje (from Image 9) */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#161B26] to-[#0E121A] border border-white/10 shadow-xl space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#E5A93C]">
                <span className="flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  REC [4K 24FPS]
                </span>
                <span>BOGOTÁ NOCTURNA</span>
              </div>

              <h4 className="font-bebas text-2xl text-white tracking-wide">
                CAPITAL DEL RODAJE
              </h4>

              <p className="font-poppins text-xs text-[#D5DBE5] leading-relaxed">
                Producción móvil y coordinación de equipos según las necesidades de cada proyecto.
              </p>

              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#9AA4B2]">
                <span>ALTITUD: 2.640m</span>
                <span className="text-[#00D2FF]">COLOMBIA CINE HUB</span>
              </div>
            </div>
          </div>

          {/* Columna 2: Mapa Estilizado & Formulario de Cotización */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mapa Interactivo Estilizado (from Image 9) */}
            <div className="rounded-2xl overflow-hidden bg-[#131720] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00D2FF]">
                  <MapPin className="w-4 h-4 text-[#00D2FF]" />
                  <span>BOGOTÁ STUDIO — CHAPINERO CENTRAL</span>
                </div>
                <div className="text-[10px] font-mono text-[#9AA4B2]">
                  4.6534° N, 74.0560° W
                </div>
              </div>

              {/* Styled Vector Map View */}
              <div className="relative w-full h-40 rounded-xl overflow-hidden bg-[#0A0D14] border border-white/10 flex items-center justify-center">
                {/* Visual Grid Lines */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00d2ff_1px,transparent_1px)] [background-size:20px_20px]" />

                {/* Radar ring animation */}
                <div className="relative flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-[#00D2FF]/30 animate-ping absolute" />
                  <div className="w-10 h-10 rounded-full bg-[#00D2FF]/20 border border-[#00D2FF] flex items-center justify-center shadow-[0_0_15px_#00D2FF]">
                    <div className="w-3 h-3 rounded-full bg-[#00D2FF]" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-black/80 border border-white/10 text-[10px] font-mono text-white">
                  SEDE PRINCIPAL 974 • CRA 7
                </div>

                <a
                  href="https://maps.google.com/?q=Bogota+Chapinero"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#00D2FF]/20 hover:bg-[#00D2FF] hover:text-black text-[#00D2FF] border border-[#00D2FF]/40 text-[10px] font-mono flex items-center gap-1 transition-colors"
                >
                  <span>ABRIR MAPA</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Formulario de Cotización */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#131720]/95 border border-white/10 shadow-2xl">
              {submitted ? (
                <div className="text-center py-10 space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-bebas text-3xl text-white tracking-wide">
                    ¡COTIZACIÓN RECIBIDA CON ÉXITO!
                  </h3>
                  <p className="font-poppins text-xs sm:text-sm text-[#D5DBE5] max-w-md mx-auto leading-relaxed">
                    Gracias <span className="text-white font-medium">{formData.fullName}</span>. Nuestro equipo de producción técnica revisará los detalles de tu proyecto y te responderá en menos de 24 horas.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleSendToWhatsApp}
                      className="px-6 py-3 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2 shadow-lg"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>ENVIAR COPIA DIRECTA A WHATSAPP</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          serviceType: 'Videoclips Musicales (Cat. A)',
                          projectDetails: '',
                        });
                      }}
                      className="px-4 py-2 text-xs text-white/50 hover:text-white underline"
                    >
                      Nueva cotización
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
                      CONTÁCTANOS
                    </h3>
                    <span className="text-[10px] font-mono text-[#9AA4B2]">
                      * CAMPOS OBLIGATORIOS
                    </span>
                  </div>

                  {formError && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-poppins">
                      {formError}
                    </div>
                  )}

                  {/* Nombre Completo */}
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-white/90 mb-1">
                      Nombre Completo / Artista / Banda *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Juan Pérez / Banda Neon Wave"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-white/30 text-xs font-poppins focus:outline-none focus:border-[#00D2FF] transition-colors"
                    />
                  </div>

                  {/* Correo y Teléfono en 2 columnas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-montserrat font-semibold text-white/90 mb-1">
                        E-mail de Contacto *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="contacto@artista.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-white/30 text-xs font-poppins focus:outline-none focus:border-[#00D2FF] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-montserrat font-semibold text-white/90 mb-1">
                        Celular / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+57 300 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-white/30 text-xs font-poppins focus:outline-none focus:border-[#00D2FF] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Servicio a Cotizar */}
                  <div>
                    <label className="block text-xs font-montserrat font-semibold text-white/90 mb-1">
                      ¿Qué quieres cotizar? *
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/80 border border-white/15 text-white text-xs font-poppins focus:outline-none focus:border-[#00D2FF] transition-colors"
                    >
                      <option value="Videoclips Musicales (Cat. A)">
                        Categoría A: Videoclips Musicales
                      </option>
                      <option value="Cobertura Audiovisual y Eventos (Cat. A)">
                        Categoría A: Cobertura Audiovisual / En Vivo / BTS
                      </option>
                      <option value="Dirección Creativa y Branding (Cat. B)">
                        Categoría B: Dirección Creativa & Desarrollo de Marca
                      </option>
                      <option value="Fotografía Artística de Portada / Editorial (Cat. B)">
                        Categoría B: Fotografía Artística & Editorial
                      </option>
                      <option value="Fotografía E-commerce & Merchandising (Cat. C)">
                        Categoría C: Fotografía E-commerce & Merchandising
                      </option>
                      <option value="Teasers & Contenido para Redes (Cat. D)">
                        Categoría D: Teasers, Reels & TikToks Verticales
                      </option>
                      <option value="Press Kit Electrónico EPK (Cat. D)">
                        Categoría D: Press Kit Electrónico (EPK)
                      </option>
                      <option value="Paquete Completo 360°">
                        Paquete Completo Integral 360° (Video + Foto + Hype)
                      </option>
                    </select>
                  </div>

                  {/* Detalles del proyecto con contador de caracteres */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-montserrat font-semibold text-white/90">
                        Detalles del proyecto & fechas estimadas
                      </label>
                      <span className={`text-[10px] font-mono ${charCount > 450 ? 'text-[#E5A93C]' : 'text-[#9AA4B2]'}`}>
                        {charCount}/500
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      maxLength={500}
                      placeholder="Cuéntanos brevemente la idea, estilo musical, locaciones pensadas o fecha tentativa de lanzamiento..."
                      value={formData.projectDetails}
                      onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-white/30 text-xs font-poppins focus:outline-none focus:border-[#00D2FF] transition-colors resize-none"
                    />
                  </div>

                  {/* Botón Enviar */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-lg bg-[#00D2FF] hover:bg-[#47D6FF] text-black font-gothic font-bold text-xs tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(0,210,255,0.45)] hover:shadow-[0_0_30px_rgba(0,210,255,0.7)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 fill-current" />
                    <span>{isSubmitting ? 'ENVIANDO...' : 'ENVIAR COTIZACIÓN ▷'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Fast Track Banner (from Image 9) */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#121620] to-[#1A2230] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-[#E5A93C]">
              <span>⚡</span>
              <span className="font-bold uppercase tracking-wider">
                RESPUESTA INMEDIATA PARA SELLOS & MANAGEMENTS
              </span>
            </div>
            <p className="font-poppins text-xs text-[#D5DBE5]">
              Llamada de preproducción técnica según agenda.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const msg = 'Hola 974 Producciones, me gustaría hablar con un productor técnico para coordinar un rodaje.';
              if (onDirectWhatsApp) onDirectWhatsApp(msg);
              else window.open(enlaceWhatsApp(msg), '_blank');
            }}
            className="px-5 py-2.5 rounded bg-[#E5A93C] hover:bg-[#F2B94F] text-black font-gothic font-bold text-xs tracking-wider uppercase transition-all shrink-0 shadow-md"
          >
            HABLAR CON UN PRODUCTOR →
          </button>
        </div>
      </div>
    </section>
  );
};
