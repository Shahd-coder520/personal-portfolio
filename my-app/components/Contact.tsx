"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

const Contact: React.FC = () => {
  // إعدادات الحركة (Animations)
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#030712] relative overflow-hidden font-sans" dir="rtl">
      
      {/* إضاءة خلفية ناعمة جداً في المنتصف */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* العنوان والدعوة */}
          <span className="text-cyan-400 font-medium tracking-widest text-sm mb-4 uppercase inline-block">
            ماذا بعد؟
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            دعنا نبني شيئاً <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">رائعاً معاً.</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            سواء كان لديك مشروع برمجي، استشارة تقنية، أو مجرد رغبة في إلقاء التحية.. صندوق رسائلي مفتوح دائماً. سأكون سعيدة بالرد عليك في أقرب وقت ممكن.
          </p>

          {/* زر التواصل المباشر (يفتح الإيميل) */}
          <a 
            href="mailto:your.email@example.com" 
            className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:bg-cyan-500 hover:text-white hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:-translate-y-1"
          >
            راسلني الآن
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>

          {/* روابط السوشيال ميديا أو المنصات المهنية */}
          <div className="flex justify-center gap-6 mt-16 border-t border-slate-800/80 pt-12">
            {[
              { name: "LinkedIn", url: "#", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /> },
              { name: "GitHub", url: "#", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /> },
              { name: "Twitter / X", url: "#", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /> },
            ].map((social, index) => (
              <a 
                key={index} 
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800 border border-transparent hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1"
                aria-label={social.name}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* الـ Footer (حقوق النشر) */}
      <div className="absolute bottom-6 w-full text-center text-slate-500 text-sm">
        <p>تم التصميم والتطوير بشغف بواسطة <span className="text-slate-300 font-medium">شهد</span> © {new Date().getFullYear()}</p>
      </div>

    </section>
  );
};

export default Contact;