
import React from 'react';
import { FacebookIcon, InstagramIcon } from './icons';

export default function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800">
            <div className="container mx-auto px-6 lg:px-8 py-8">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                    <div className="mb-4 sm:mb-0">
                        <span className="text-xl font-bold text-white">Plomeros de <span className="text-orange-500">Oriente</span></span>
                        <p className="text-slate-400 text-sm mt-1">
                            &copy; {new Date().getFullYear()} Soluciones de Plomería Avanzada.
                        </p>
                    </div>
                    <div className="flex items-center space-x-6">
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">
                            <FacebookIcon className="w-6 h-6" />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">
                            <InstagramIcon className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
