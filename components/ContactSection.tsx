
import React from 'react';
import { useInView } from '../hooks/useInView';
import { MapPinIcon, MailIcon, PhoneIcon, MessageSquareIcon } from './icons';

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

export default function StoryAndContactSection() {
    return (
        <div id="contact">
            {/* --- OUR STORY SECTION --- */}
            <section className="py-20 bg-white border-b border-slate-100">
                <div className="container mx-auto px-6 lg:px-8">
                     <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2">
                            <AnimatedDiv>
                                <h2 className="text-3xl font-bold text-slate-900 mb-6">La Promesa de Soluciones, <span className="text-blue-600">No de Destrozos.</span></h2>
                                <p className="text-slate-600 text-lg leading-relaxed mb-4">
                                    Todo comenzó con una pregunta simple: <span className="italic font-medium">¿Por qué un problema de plomería tiene que ser un desastre?</span>
                                </p>
                                <p className="text-slate-600 text-lg leading-relaxed">
                                    Fundamos esta empresa para acabar con las adivinanzas y los martillazos innecesarios. Invertimos en tecnología porque respetamos su propiedad y su tiempo. Somos la plomería moderna: precisa, honesta y eficaz.
                                </p>
                            </AnimatedDiv>
                        </div>
                        <div className="md:w-1/2">
                            <AnimatedDiv delay={200}>
                                <img 
                                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1600&auto=format&fit=crop" 
                                    alt="Equipo humano profesional" 
                                    className="rounded-2xl shadow-xl w-full object-cover h-80 grayscale hover:grayscale-0 transition-all duration-500"
                                />
                            </AnimatedDiv>
                        </div>
                     </div>
                </div>
            </section>

            {/* --- CONTACT FORM SECTION --- */}
            <section className="py-24 bg-slate-900 relative">
                <div className="container mx-auto px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <AnimatedDiv>
                            <h2 className="text-4xl font-extrabold text-white sm:text-5xl tracking-tight">
                                No deje que una gotera se convierta en una inundación
                            </h2>
                            <p className="mt-6 text-lg text-slate-300">
                                Atención personalizada y equipos listos para atenderle ahora mismo.
                            </p>
                        </AnimatedDiv>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <AnimatedDiv delay={300}>
                            <div className="bg-blue-800/50 p-8 rounded-2xl border border-blue-700/50 backdrop-blur-sm">
                                <h3 className="text-2xl font-bold text-white mb-8">Contacto Inmediato</h3>
                                <div className="space-y-8">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                                            <PhoneIcon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-slate-300 text-sm font-medium uppercase tracking-wider">Línea de Emergencia</p>
                                            <p className="text-2xl font-bold text-white">+1 (555) 012-3456</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                                            <MessageSquareIcon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-slate-300 text-sm font-medium uppercase tracking-wider">WhatsApp Directo</p>
                                            <p className="text-2xl font-bold text-white">+1 (555) 987-6543</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0">
                                            <MailIcon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-slate-300 text-sm font-medium uppercase tracking-wider">Correo Electrónico</p>
                                            <p className="text-lg font-medium text-white">ayuda@plomeriaavanzada.com</p>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-8 pt-8 border-t border-blue-700/50 text-center">
                                        <p className="text-slate-300 font-medium">📍 Servicio Garantizado | ⚡ Atención Inmediata</p>
                                    </div>
                                </div>
                            </div>
                        </AnimatedDiv>
                        
                        <AnimatedDiv delay={450}>
                            <div className="p-8 bg-white rounded-2xl shadow-2xl">
                                <h3 className="text-2xl font-bold text-slate-900 mb-6">Solicitar Diagnóstico</h3>
                                <form action="#" method="POST" className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-bold text-slate-700">Nombre Completo</label>
                                        <input type="text" id="name" name="name" className="mt-1 block w-full bg-slate-50 border border-slate-300 rounded-lg shadow-sm py-3 px-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Juan Pérez" />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-bold text-slate-700">Teléfono</label>
                                        <input type="tel" id="phone" name="phone" className="mt-1 block w-full bg-slate-50 border border-slate-300 rounded-lg shadow-sm py-3 px-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="(555) 000-0000" />
                                    </div>
                                    <div>
                                        <label htmlFor="type" className="block text-sm font-bold text-slate-700">Tipo de Problema</label>
                                        <select id="type" name="type" className="mt-1 block w-full bg-slate-50 border border-slate-300 rounded-lg shadow-sm py-3 px-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                            <option>Residencial - Filtración</option>
                                            <option>Residencial - Destape</option>
                                            <option>Comercial / Empresarial</option>
                                            <option>Emergencia General</option>
                                        </select>
                                    </div>
                                    <div>
                                        <button type="submit" className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:-translate-y-1">
                                            Contactar Ahora
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </AnimatedDiv>
                    </div>
                </div>
            </section>
        </div>
    );
}
