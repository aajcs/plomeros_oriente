
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareIcon, XIcon, SendIcon } from './icons';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50 hidden md:block">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-colors border-2 border-white"
                    aria-label="Open chat"
                >
                    <AnimatePresence>
                        {isOpen ? (
                            <motion.div initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                <XIcon className="w-8 h-8" />
                            </motion.div>
                        ) : (
                            <motion.div initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                <MessageSquareIcon className="w-8 h-8" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="fixed bottom-24 right-6 z-50 w-full max-w-sm bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                        style={{ height: '500px' }}
                    >
                        {/* Header */}
                        <div className="flex-shrink-0 p-4 bg-blue-600 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-white">Asistente de Emergencias</h3>
                            <button onClick={() => setIsOpen(false)} className="text-blue-100 hover:text-white">
                                <XIcon className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-slate-50">
                            <div className="flex justify-start">
                                <div className="bg-white border border-slate-200 text-slate-700 p-3 rounded-lg rounded-tl-none max-w-xs shadow-sm">
                                    ¡Hola! ¿Tiene una emergencia de plomería en este momento?
                                </div>
                            </div>
                             <div className="flex justify-start">
                                <div className="bg-white border border-slate-200 text-slate-700 p-3 rounded-lg rounded-tl-none max-w-xs shadow-sm">
                                    Puedo ayudarle a agendar una visita técnica o contactar a la cuadrilla más cercana.
                                </div>
                            </div>
                        </div>

                        {/* Input */}
                        <div className="flex-shrink-0 p-4 border-t border-slate-200 bg-white">
                            <form className="flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="Describa su problema..."
                                    className="flex-grow bg-slate-100 border border-slate-300 rounded-full py-2 px-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button type="submit" className="bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 transition-colors flex-shrink-0">
                                    <SendIcon className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
