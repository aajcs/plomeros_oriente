
import React from 'react';
import { useInView } from '../hooks/useInView';
import { CameraIcon, ClockIcon, WrenchIcon } from './icons';

// --- TYPES ---
interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

// --- DATA ---
const features: Feature[] = [
    {
        title: "Cero Daños Innecesarios",
        description: "Usamos cámaras de inspección y sensores ultrasónicos para localizar el problema exacto sin romper su infraestructura.",
        icon: CameraIcon
    },
    {
        title: "Respuesta Rápida y Eficiente",
        description: "Diagnóstico certero que reduce el tiempo de reparación a la mitad. Su negocio o su hogar vuelven a la normalidad de inmediato.",
        icon: ClockIcon
    },
    {
        title: "Maquinaria Especializada",
        description: "Hidro-propulsión, geófonos y equipos de termografía de vanguardia que otros plomeros no tienen.",
        icon: WrenchIcon
    }
];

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

export default function SolutionSection() {
  return (
    <section id="solution" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
                <AnimatedDiv>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-6">
                        Tecnología de Precisión al Servicio de su Tranquilidad
                    </h2>
                    <p className="text-slate-300 text-lg mb-10">
                        Olvídese de las adivinanzas. Nuestra inversión en tecnología de punta nos permite ver lo que otros no ven, resolviendo problemas complejos de forma quirúrgica.
                    </p>
                </AnimatedDiv>

                <div className="space-y-8">
                    {features.map((feature, index) => (
                        <AnimatedDiv key={index} delay={index * 100}>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center">
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white">{feature.title}</h4>
                                    <p className="text-slate-400 mt-2">{feature.description}</p>
                                </div>
                            </div>
                        </AnimatedDiv>
                    ))}
                </div>
            </div>
            
            <AnimatedDiv delay={300}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                    <img 
                        src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=1600&auto=format&fit=crop" 
                        alt="Equipo de hidrojet de alta presión" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8">
                        <p className="text-orange-400 font-bold text-sm tracking-wider uppercase">Nuestra Diferencia</p>
                        <p className="text-white font-medium">Equipos de alto rendimiento</p>
                    </div>
                </div>
            </AnimatedDiv>
        </div>
      </div>
    </section>
  );
}
