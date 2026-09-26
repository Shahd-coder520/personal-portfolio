"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

const Portfolio: React.FC = () => {
  // The projects array contains details of each project, including title, category, description, tech stack, and a link.
  const projects = [
    {
      id: 1,
      title: "تطبيق تعديل الفيديو",
      category: "تطبيق موبايل",
      description: "تطبيق متكامل لتحرير مقاطع الفيديو يوفر أدوات قص، دمج، وإضافة تأثيرات بصرية، تم تطويره بتركيز عالي على الأداء وتجربة المستخدم.",
      techStack: ["Flutter", "Video Processing", "UI/UX"],
      link: "#"
    },
    {
      id: 2,
      title: "نظام المنيو الذكي",
      category: "تطبيق ويب / موبايل",
      description: "حل رقمي للمطاعم يتيح تصفح القوائم التفاعلية والطلب المباشر، مصمم ليكون سريع الاستجابة ويوفر تجربة طلب سلسة للعملاء.",
      techStack: ["React.js", "Tailwind CSS", "State Management"],
      link: "#"
    },
    {
      id: 3,
      title: "موقع شركة Nova Tech",
      category: "تطوير ويب",
      description: "منصة ويب رسمية للشركة تم بناؤها من الصفر، تعكس الهوية المؤسسية وتقدم سرعة تصفح عالية مع واجهة مستخدم عصرية ومريحة.",
      techStack: ["Next.js", "Responsive Design", "Frontend"],
      link: "#"
    },
    {
      id: 4,
      title: "بنية شبكات وإدارة مخاطر",
      category: "شبكات وأمن سيبراني",
      description: "مشاريع متقدمة تشمل إعداد VLANs، إدارة حزم البيانات (Bandwidth)، وتطبيق استراتيجيات إدارة المخاطر لضمان بيئة شبكية آمنة ومستقرة.",
      techStack: ["Network Design", "Risk Management", "Cybersecurity"],
      link: "#"
    }
  ];

  // Projects container animation settings
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: "easeOut" } 
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-[#030712] relative overflow-hidden font-sans" dir="rtl">
      
      {/* Background Blur */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-700/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-cyan-400 font-medium tracking-widest text-sm mb-3 uppercase inline-block"
            >
              أعمالي
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-white"
            >
              مشاريع <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">أفخر بها.</span>
            </motion.h2>
          </div>
          
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
          >
            <a href="#" className="hidden md:flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors group">
              مشاهدة كل الأعمال
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </a>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={cardVariants}
              className="bg-[#0a0f1c]/50 backdrop-blur-sm border border-slate-800/80 rounded-3xl overflow-hidden group hover:border-slate-600 transition-all duration-500 flex flex-col"
            >
              {/* Project Image */}
              <div className="relative h-60 w-full bg-slate-800 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] to-transparent z-10 opacity-60"></div>
                
                {/* Zoom Effect on Hover */}
                <div className="w-full h-full flex items-center justify-center text-slate-500 bg-slate-900 group-hover:scale-105 transition-transform duration-700">
                  [مكان صورة المشروع - {project.title}]
                </div>
                
                {/* Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-4 py-1.5 bg-[#030712]/80 backdrop-blur-md border border-slate-700/50 text-cyan-300 text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                
                <div>
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, index) => (
                      <span key={index} className="text-xs font-medium text-slate-300 bg-slate-800/50 px-3 py-1 rounded-md border border-slate-700/30">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Details Link */}
                  <a href={project.link} className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                    عرض التفاصيل
                    <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile View Button */}
        <div className="mt-12 text-center md:hidden">
           <a href="#" className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors font-medium">
              مشاهدة كل الأعمال
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </a>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;