
import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, CheckCircleIcon } from './icons';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      
      {/* Background Image Split */}
      <div className="absolute inset-0 z-0 flex flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 bg-slate-50"></div>
        <div className="w-full lg:w-1/2 h-full relative">
           <img 
            src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=2944&auto=format&fit=crop" 
            alt="Técnico usando cámara de inspección"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
           />
           <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="lg:w-1/2 pt-12 lg:pt-0 lg:pr-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                 <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-sm font-bold mb-6 border border-orange-200">
                    Servicio 24/7 para Hogar y Empresas
                 </span>
                 <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
                    Soluciones de Plomería Avanzada: <br/>
                    <span className="text-blue-600">Sin Daños, Sin Demoras.</span>
                 </h1>
                 <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
                    Expertos en detección de fugas y destape de cañerías con tecnología no invasiva. Protegemos su hogar y la continuidad de su negocio con diagnósticos precisos.
                 </p>

                 <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <a href="#contact" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-white bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600 transform hover:scale-105 transition-all duration-200">
                        Solicitar Diagnóstico Ahora
                    </a>
                    <a href="tel:+1234567890" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-blue-700 bg-white border-2 border-blue-100 rounded-lg shadow-sm hover:border-blue-300 hover:bg-blue-50 transition-all duration-200">
                        <PhoneIcon className="w-5 h-5 mr-2" />
                        Llamar por Emergencia
                    </a>
                 </div>

                 <div className="mt-10 flex items-center gap-6 text-sm font-medium text-slate-500">
                    <div className="flex items-center gap-2">
                        <CheckCircleIcon className="w-5 h-5 text-green-500" />
                        <span>Cero Rompe-rompe</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircleIcon className="w-5 h-5 text-green-500" />
                        <span>Atención en 60min</span>
                    </div>
                 </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
