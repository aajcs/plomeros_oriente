
import React from 'react';
import { useInView } from '../hooks/useInView';
import { HomeIcon, BuildingIcon, AlertTriangleIcon } from './icons';

// --- TYPES ---
interface PainPoint {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  color: string;
}

// --- DATA ---
const painPoints: PainPoint[] = [
  {
    icon: HomeIcon,
    title: 'Para su Hogar',
    description: '¿Le preocupa que reparar una filtración signifique romper sus pisos y paredes, llenando su casa de escombros?',
    color: 'text-blue-500',
  },
  {
    icon: BuildingIcon,
    title: 'Para su Empresa',
    description: '¿Cuánto dinero pierde cada hora que su negocio está detenido por un problema de tuberías o baños clausurados?',
    color: 'text-slate-600',
  },
  {
    icon: AlertTriangleIcon,
    title: 'La Realidad Común',
    description: 'Muchos servicios carecen del equipo adecuado, adivinando el problema y causando daños costosos innecesarios.',
    color: 'text-orange-500',
  },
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

// --- MAIN COMPONENT ---
export default function PainPointsSection() {
  return (
    <section id="problems" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <AnimatedDiv>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl tracking-tight">
              ¿Cansado de los "arreglos" que terminan en desastre?
            </h2>
          </AnimatedDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {painPoints.map((item, index) => (
            <AnimatedDiv key={item.title} delay={index * 150}>
                <div className="relative group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center">
                    <div className="mb-6 p-4 rounded-full bg-white shadow-md group-hover:scale-110 transition-transform duration-300">
                        <item.icon className={`w-10 h-10 ${item.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-4">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
            </AnimatedDiv>
          ))}
        </div>
        
        <AnimatedDiv delay={450}>
            <div className="mt-16 text-center">
                <p className="text-xl font-medium text-blue-700">
                    Existe una forma mejor, más limpia y más rápida de solucionarlo.
                </p>
            </div>
        </AnimatedDiv>
      </div>
    </section>
  );
}
