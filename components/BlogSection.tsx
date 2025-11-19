
import React from 'react';
import { useInView } from '../hooks/useInView';

// --- TYPES ---
interface Testimonial {
    id: string;
    quote: string;
    author: string;
    role: string;
    type: 'Hogar' | 'Comercial' | 'Técnico';
}

// --- DATA ---
const testimonials: Testimonial[] = [
    {
        id: 't1',
        quote: "Mi piso de madera se salvó. No tuvieron que romper nada y la limpieza fue impecable. Pensé que sería un desastre, pero fue todo lo contrario.",
        author: "Ana M.",
        role: "Propietaria",
        type: "Hogar"
    },
    {
        id: 't2',
        quote: "Evitamos cerrar la cocina ese día. Llegaron en 45 minutos y resolvieron el atasco con equipos que nunca había visto. Servicio de primera.",
        author: "Gerencia Edificio Alfa",
        role: "Administración",
        type: "Comercial"
    },
    {
        id: 't3',
        quote: "Otros dos plomeros fallaron y solo rompieron paredes. Ellos llegaron con su cámara y encontraron la fuga exacta en 10 minutos. Impresionante.",
        author: "Carlos R.",
        role: "Cliente",
        type: "Técnico"
    }
];

// --- CHILD COMPONENTS ---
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

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-24 bg-blue-50">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <AnimatedDiv>
                        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
                            Lo que dicen quienes ya recuperaron su tranquilidad
                        </h2>
                    </AnimatedDiv>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <AnimatedDiv key={t.id} delay={index * 150}>
                            <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100 h-full flex flex-col relative">
                                {/* Quote Icon */}
                                <div className="absolute top-6 right-6 text-blue-100">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                                    </svg>
                                </div>
                                <p className="text-slate-600 italic mb-6 relative z-10 flex-grow">
                                    "{t.quote}"
                                </p>
                                <div className="border-t border-slate-100 pt-4">
                                    <p className="font-bold text-slate-900">{t.author}</p>
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm text-slate-500">{t.role}</p>
                                        <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-600 rounded-md">
                                            {t.type}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </AnimatedDiv>
                    ))}
                </div>
            </div>
        </section>
    );
}
