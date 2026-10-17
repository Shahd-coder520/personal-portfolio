"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#030712] text-white min-h-screen flex items-center overflow-hidden px-6 md:px-12 lg:px-24 font-sans" dir="rtl">
      {/* the background blobs */}
      <div className="absolute top-0 right-[-10%] w-[400px] h-[400px] lg:w-[600px] lg:h-[600px] bg-blue-700/30 rounded-full mix-blend-screen filter blur-[120px] lg:blur-[150px] animate-blob -z-10"></div>
      
      {/* the second animated blob */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] bg-cyan-500/20 rounded-full mix-blend-screen filter blur-[120px] lg:blur-[150px] animate-blob [animation-delay:4s] -z-10"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-10 lg:mt-0">
        
        {/* the buttons & texts */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start text-right"
        >
          <span className="flex items-center gap-2 text-cyan-400 font-medium tracking-wide mb-4 text-sm md:text-base">
            مرحباً، أنا شهد 
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.2] mb-6">
            <span className="block text-slate-100 mb-2">تطوير برمجيات.</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700">
              برؤية أعمال متكاملة.
            </span>
          </h1>
          
          <p className="text-slate-400 text-base md:text-lg font-light leading-relaxed max-w-lg mb-10">
            أدمج بين قوة الأكواد في بناء تطبيقات الويب والموبايل، وبين التخطيط الاستراتيجي، لأقدم لك منتجاً رقمياً قابلاً للتوسع ويتجاوز التوقعات.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto">
            
            {/* زر تصفح أعمالي - يوجه إلى GitHub */}
            <a 
              href="https://github.com/Shahd-coder520" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              تصفح أعمالي
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
            
            {/* زر تحميل السيرة الذاتية - يقوم بتنزيل الـ PDF */}
            <a 
              href="/shahd abo saad.pdf" 
              download="shahd abo saad.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border border-slate-600 hover:border-cyan-400 hover:bg-cyan-900/10 text-slate-300 hover:text-cyan-400 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              تحميل السيرة الذاتية
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            </a>
          </div>
        </motion.div>

       {/* the second section: the image and floating card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* التوهج الخلفي */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-blue-600/30 rounded-full blur-[80px] -z-10"></div>
          
          {/* الحاوية الرئيسية للصورة والبطاقة معاً */}
          <div className="relative z-10 w-full max-w-sm lg:max-w-md">
            
            {/* 1. الصورة */}
            <div className="relative w-full aspect-[4/5] bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden shadow-2xl backdrop-blur-sm">
              <Image 
                src="/imgs/personal.jpg"
                alt="الصورة الشخصية لشهد"
                fill
                className="object-cover object-top"
                priority 
              />
            </div>

            {/* 2. البطاقة العائمة (نقلناها إلى هنا وأضفنا z-20) */}
            <div className="absolute -bottom-6 -left-6 md:-left-10 z-20 bg-[#0f172a]/80 backdrop-blur-md border border-slate-700 p-5 rounded-2xl shadow-xl flex flex-col items-center gap-1 animate-[bounce_3s_infinite]">
              <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                +3
              </span>
              <span className="text-xs text-slate-400 font-medium tracking-wide">
                مشاريع منجزة
              </span>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;