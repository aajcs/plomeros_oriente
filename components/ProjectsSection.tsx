
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { HomeIcon, BuildingIcon, CheckCircleIcon } from './icons';

// --- DATA ---
const services = {
    residential: {
        title: "Residencial",
        benefit: "Cuidamos su casa como si fuera nuestra.",
        items: [
            "Detección de filtraciones sin romper pisos",
            "Destape de cañerías, inodoros y desagües",
            "Limpieza de tanques de agua",
            "Mantenimiento de grifería y calentadores",
            "Inspección preventiva de tuberías antiguas"
        ]
    },
    commercial: {
        title: "Comercial",
        benefit: "Minimizamos el tiempo de inactividad operativa.",
        items: [
            "Mantenimiento de redes hidrosanitarias para edificios",
            "Atención prioritaria a emergencias 24/7",
            "Limpieza industrial con Hidrojet",
            "Informes técnicos para administradores y seguros",
            "Instalación de sistemas de bombeo"
        ]
    }
};

// --- COMPONENTS ---
const AnimatedDiv: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function ServicesTabsSection() {
    const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential');

    return (
        <section id="services" className="py-24 bg-slate-50">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <AnimatedDiv>
                        <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight">
                            Nuestros Servicios
                        </h2>
                        <p className="mt-4 text-lg text-slate-600">
                            Soluciones adaptadas a las necesidades específicas de su propiedad.
                        </p>
                    </AnimatedDiv>
                </div>

                <div className="flex justify-center mb-12">
                    <div className="bg-white p-1 rounded-xl shadow-md inline-flex">
                        <button
                            onClick={() => setActiveTab('residential')}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all ${
                                activeTab === 'residential' 
                                ? 'bg-blue-600 text-white shadow-sm' 
                                : 'text-slate-500 hover:text-blue-600'
                            }`}
                        >
                            <HomeIcon className="w-4 h-4" />
                            Hogares
                        </button>
                        <button
                            onClick={() => setActiveTab('commercial')}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all ${
                                activeTab === 'commercial' 
                                ? 'bg-blue-600 text-white shadow-sm' 
                                : 'text-slate-500 hover:text-blue-600'
                            }`}
                        >
                            <BuildingIcon className="w-4 h-4" />
                            Empresas
                        </button>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100"
                        >
                            <div className="p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h3 className="text-3xl font-bold text-slate-900 mb-2">
                                        {services[activeTab].title}
                                    </h3>
                                    <p className="text-orange-500 font-semibold mb-6 text-lg">
                                        {services[activeTab].benefit}
                                    </p>
                                    <ul className="space-y-4">
                                        {services[activeTab].items.map((item, i) => (
                                            <li key={i} className="flex items-start text-slate-700">
                                                <CheckCircleIcon className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-8">
                                        <a href="#contact" className="text-blue-600 font-bold hover:underline inline-flex items-center">
                                            Solicitar cotización {activeTab === 'residential' ? 'residencial' : 'comercial'} &rarr;
                                        </a>
                                    </div>
                                </div>
                                <div className="h-full min-h-[300px] rounded-xl overflow-hidden relative">
                                    <img 
                                        src={activeTab === 'residential' 
                                            ? "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop" 
                                            : "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1600&auto=format&fit=crop"
                                        }
                                        alt={services[activeTab].title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
