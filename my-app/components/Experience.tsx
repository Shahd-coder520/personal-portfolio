"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

const Experience: React.FC = () => {
  // بيانات الخبرات العملية
  const experiences = [
    {
      id: 1,
      title: "مطورة برمجيات",
      company: "Nova Tech",
      date: "تدريب وعمل (3 أشهر)",
      description: "بدأت بفترة تدريب مكثفة، تلاها استلام وتطوير مشاريع حقيقية شملت بناء موقع الشركة الإلكتروني وتطوير تطبيق متكامل لتعديل الفيديو."
    },
    {
      id: 2,
      title: "منحة الشبكات والأمن السيبراني",
      company: "برنامج تدريبي عملي",
      date: "مشاريع منجزة",
      description: "إنجاز 4 مشاريع تقنية متقدمة: 3 مشاريع تركزت على البنية التحتية للشبكات، ومشروع مخصص لإدارة المخاطر (Risk Management)."
    },
    {
      id: 3,
      title: "صانعة محتوى تقني",
      company: "منصات التواصل الاجتماعي",
      date: "مستمر",
      description: "إعداد وتقديم محتوى متخصص في البرمجة والتكنولوجيا، يهدف إلى تبسيط المفاهيم البرمجية ومشاركة المعرفة التقنية مع المجتمع."
    }
  ];

  // بيانات التعليم الأكاديمي
  const education = [
    {
      id: 1,
      title: "تقنية المعلومات (IT)",
      institution: "الجامعة الافتراضية السورية (SVU)",
      date: "السنة الأولى - مستمر",
      description: "دراسة الأسس الأكاديمية لعلوم الحاسوب والبرمجة، وتطوير التفكير المنطقي والخوارزمي لحل المشكلات التقنية."
    },
    {
      id: 2,
      title: "إدارة الأعمال (Business Administration)",
      institution: "جامعة الشعب (UoPeople)",
      date: "مستمر",
      description: "دراسة استراتيجيات الأعمال والإدارة، مما يمنحني القدرة على فهم الجانب التجاري للمشاريع التقنية وتخطيطها بشكل فعال."
    }
  ];

  // إعدادات الحركة (Animations)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id="experience" className="py-24 bg-[#030712] relative overflow-hidden font-sans" dir="rtl">
      
      {/* إضاءة خلفية ناعمة */}
      <div className="absolute top-40 left-0 w-[400px] h-[400px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* عنوان القسم */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-400 font-medium tracking-widest text-sm mb-3 uppercase inline-block"
          >
            مسيرتي
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            الخبرات <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">والتعليم.</span>
          </motion.h2>
        </div>

        {/* تقسيم الشاشة لعمودين (الخبرات والتعليم) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
          
          {/* ======== عمود الخبرات العملية ======== */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="p-2 bg-blue-900/40 text-cyan-400 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </span>
              الخبرات العملية
            </h3>
            
            <div className="border-r-2 border-slate-800 pr-6 space-y-10">
              {experiences.map((exp) => (
                <motion.div key={exp.id} variants={itemVariants} className="relative group">
                  {/* النقطة المضيئة على الخط الزمني */}
                  <div className="absolute -right-[33px] top-1 w-4 h-4 bg-[#030712] border-2 border-cyan-500 rounded-full group-hover:bg-cyan-500 group-hover:shadow-[0_0_10px_#22d3ee] transition-all duration-300"></div>
                  
                  <div className="bg-[#0a0f1c]/50 backdrop-blur-sm border border-slate-800/80 p-6 rounded-2xl hover:border-slate-700 transition-colors">
                    <span className="text-cyan-400 text-sm font-medium block mb-2">{exp.date}</span>
                    <h4 className="text-xl font-bold text-white mb-1">{exp.title}</h4>
                    <span className="text-slate-400 text-sm block mb-4">{exp.company}</span>
                    <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ======== عمود التعليم الأكاديمي ======== */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="p-2 bg-purple-900/40 text-purple-400 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" /></svg>
              </span>
              التعليم الأكاديمي
            </h3>
            
            <div className="border-r-2 border-slate-800 pr-6 space-y-10">
              {education.map((edu) => (
                <motion.div key={edu.id} variants={itemVariants} className="relative group">
                  {/* النقطة المضيئة على الخط الزمني */}
                  <div className="absolute -right-[33px] top-1 w-4 h-4 bg-[#030712] border-2 border-purple-500 rounded-full group-hover:bg-purple-500 group-hover:shadow-[0_0_10px_#a855f7] transition-all duration-300"></div>
                  
                  <div className="bg-[#0a0f1c]/50 backdrop-blur-sm border border-slate-800/80 p-6 rounded-2xl hover:border-slate-700 transition-colors">
                    <span className="text-purple-400 text-sm font-medium block mb-2">{edu.date}</span>
                    <h4 className="text-xl font-bold text-white mb-1">{edu.title}</h4>
                    <span className="text-slate-400 text-sm block mb-4">{edu.institution}</span>
                    <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;