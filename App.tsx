
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/AboutSection'; // Mapped to Hero
import PainPointsSection from './components/ServicesSection'; // Mapped to Pain Points
import ServicesTabsSection from './components/ProjectsSection'; // Mapped to Services
import SolutionSection from './components/CertificationsSection'; // Mapped to Solution
import TestimonialsSection from './components/BlogSection'; // Mapped to Testimonials
import StoryAndContactSection from './components/ContactSection'; // Mapped to Contact/Story
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { PhoneIcon, MessageSquareIcon } from './components/icons';

const MobileStickyBar = () => (
  <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 p-3 flex gap-3 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
    <a href="tel:+15550123456" className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform">
        <PhoneIcon className="w-5 h-5" />
        Llamar
    </a>
    <a href="#" className="flex-1 bg-green-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform">
        <MessageSquareIcon className="w-5 h-5" />
        WhatsApp
    </a>
  </div>
);

export default function App() {
  return (
    <div className="relative bg-slate-50">
      <Header />
      <main>
        <HeroSection />
        <PainPointsSection />
        <SolutionSection />
        <ServicesTabsSection />
        <TestimonialsSection />
        <StoryAndContactSection />
      </main>
      <Footer />
      <Chatbot />
      <MobileStickyBar />
    </div>
  );
}
