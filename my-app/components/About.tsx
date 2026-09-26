"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

const About: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { type: "spring", stiffness: 100, damping: 20 } 
    }
  };

  return (
    <section id="about" className="py-24 bg-[#030712] relative overflow-hidden font-sans" dir="rtl">
      {/* Soft Light Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-900/10 rounded-[100%] blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Title */}
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            نظرة <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">عن قرب.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            أجمع بين المنطق البرمجي والرؤية الإدارية لبناء مشاريع رقمية تخدم أهداف العمل.
          </p>
        </div>

        {/* Bento Box Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative z-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(180px,auto)]"
        >
          
          {/* First Box: Introductory Text */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-3 bg-[#0a0f1c]/80 backdrop-blur-sm border border-slate-800/80 rounded-3xl p-8 hover:border-slate-700 transition-colors relative overflow-hidden group"
          >
            {/* Soft Light Corner */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              رحلتي باختصار
            </h3>
            <p className="text-slate-400 leading-relaxed md:text-lg relative z-10">
              بدأت رحلتي بشغف التكنولوجيا، مما قادني لدراسة تقنية المعلومات في الجامعة الافتراضية السورية (SVU). ولكن لإدراكي أن البرمجة وحدها لا تكفي لبناء مشاريع ناجحة، اتجهت لدراسة إدارة الأعمال في جامعة الشعب (UoPeople). هذا المزيج منحني رؤية استراتيجية فريدة؛ فأنا لا أكتب الأكواد وحسب، بل أحلل المتطلبات، أخطط للبنية التحتية، وأبني منتجاً يحل مشكلة حقيقية.
            </p>
          </motion.div>

          {/* Second Box: Dual Specialization */}
          <motion.div 
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-900/40 to-[#0a0f1c] border border-blue-500/30 rounded-3xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden"
          >
            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-4 text-cyan-300">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <h4 className="text-white font-bold text-lg mb-1">تخصص مزدوج</h4>
            <p className="text-slate-400 text-sm">IT & Business</p>
          </motion.div>

          {/* Third Box: Achievement Numbers */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-2 bg-[#0a0f1c]/80 backdrop-blur-sm border border-slate-800/80 rounded-3xl p-8 flex flex-col justify-center hover:bg-[#0f172a] transition-colors"
          >
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-right">
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                  +3
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-1 mt-2 sm:mt-0">مشاريع تقنية منجزة</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">تتنوع بين تطبيقات موبايل، منصات ويب، وبنية تحتية للشبكات.</p>
                </div>
             </div>
          </motion.div>

          {/* Fourth Box: Supportive Skills */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 bg-[#0a0f1c]/80 backdrop-blur-sm border border-slate-800/80 rounded-3xl p-8 flex flex-col justify-center hover:border-slate-700 transition-colors"
          >
             <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
               <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
               مهارات داعمة
             </h4>
             <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm border border-slate-700 transition-colors hover:border-cyan-500/50 cursor-default">التفكير الاستراتيجي</span>
                <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm border border-slate-700 transition-colors hover:border-cyan-500/50 cursor-default">حل المشكلات</span>
                <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm border border-slate-700 transition-colors hover:border-cyan-500/50 cursor-default">صناعة المحتوى</span>
                <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm border border-slate-700 border-l-2 border-l-cyan-400 transition-colors hover:border-cyan-500 cursor-default">لغة إنجليزية ممتازة</span>
             </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;