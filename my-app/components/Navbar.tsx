"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  // State to track the active link
  const [activeLink, setActiveLink] = useState('الرئيسية');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '#' },
    { name: 'من أنا', href: '#about' },
    { name: 'المهارات', href: '#skills' },
    { name: 'الأعمال', href: '#portfolio' },
    { name: 'الخبرات', href: '#experience' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#030712]/90 backdrop-blur-md border-b border-slate-800/50 py-4 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#" className="text-2xl md:text-3xl font-extrabold text-white tracking-wide flex items-center">
          شهد<span className="text-blue-500 text-3xl md:text-4xl leading-none">.</span>
        </a>

        {/* Navigating Links */}
        <nav className="hidden md:flex gap-8 lg:gap-10 items-center">
          {navLinks.map((link, index) => (
            <a 
              key={index} 
              href={link.href}
              onClick={() => setActiveLink(link.name)}
              className={`text-sm font-medium transition-colors duration-300 relative group pb-1 ${
                activeLink === link.name ? 'text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}
              
              {/* Animated Underline */}
              <span className={`absolute bottom-0 right-0 h-[2px] rounded-full transition-all duration-300 ${
                activeLink === link.name 
                  ? 'w-full bg-blue-500' 
                  : 'w-0 bg-blue-500 group-hover:w-full'
              }`}></span>
            </a>
          ))}
        </nav>

        {/* Contact Button */}
        <div className="hidden md:block">
          <a 
            href="#contact" 
            className="group flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 hover:bg-blue-100 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:-translate-y-0.5"
          >
            دعنا نتحدث
            {/* Hover Effect */}
            <svg 
              className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0f1c] border-b border-slate-800 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <a 
                  key={index} 
                  href={link.href} 
                  onClick={() => {
                    setActiveLink(link.name);
                    setIsOpen(false);
                  }}
                  className={`font-medium text-base block py-2 border-b border-slate-800/50 ${
                    activeLink === link.name ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="flex justify-center items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold mt-4"
              >
                دعنا نتحدث
                <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;