
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon } from './icons';

const navLinks = [
    { href: '#hero', label: 'Inicio' },
    { href: '#problems', label: 'Problemas' },
    { href: '#solution', label: 'Soluciones' },
    { href: '#services', label: 'Servicios' },
    { href: '#testimonials', label: 'Testimonios' },
    { href: '#contact', label: 'Contacto' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-md' : 'bg-transparent'
                }`}
        >
            <div className="container mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <a href="#hero" className={`text-2xl font-extrabold tracking-tight transition-colors ${scrolled ? 'text-blue-900' : 'text-blue-900 md:text-white'}`}>
                            Plomeros de <span className="text-orange-500">Oriente</span>
                        </a>
                    </div>
                    <nav className="hidden md:block">
                        <ul className="flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className={`font-medium transition-colors duration-300 hover:text-orange-500 ${scrolled ? 'text-slate-600' : 'text-slate-100'}`}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="hidden md:block">
                         <a href="#contact" className={`flex items-center gap-2 font-bold px-4 py-2 rounded-full transition-colors ${scrolled ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-white text-blue-900 hover:bg-gray-100'}`}>
                            <PhoneIcon className="w-4 h-4" />
                            <span>Llamar Ahora</span>
                        </a>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
