"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

const Skills: React.FC = () => {
  // بيانات المهارات مقسمة لفئات لتعكس تنوع خبراتك
  const skillCategories = [
    {
      id: 1,
      title: "تطوير تطبيقات الموبايل",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />,
      skills: ["Flutter", "Kotlin", "Dart", "UI/UX Implementation", "State Management"]
    },
    {
      id: 2,
      title: "تطوير تطبيقات الويب",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
      skills: ["React.js", "Next.js", "JavaScript Canvas", "Tailwind CSS", "HTML/CSS"]
    },
    {
      id: 3,
      title: "الشبكات والأمن السيبراني",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />,
      skills: ["VLANs Configuration", "Bandwidth Management", "Network Troubleshooting", "Gateway Mapping", "Cybersecurity Basics"]
    },
    {
      id: 4,
      title: "إدارة الأعمال والأدوات",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
      skills: ["Risk Management", "Strategic Planning", "Git & GitHub", "Agile & Scrum", "System Analysis"]
    }
  ];

  // إعدادات حركة البطاقات
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#030712] relative overflow-hidden font-sans" dir="rtl">
      
      {/* إضاءة خلفية للقسم */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* عنوان القسم */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-400 font-medium tracking-widest text-sm mb-3 uppercase inline-block"
          >
            ماذا يوجد في صندوق أدواتي؟
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            المهارات <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">التقنية.</span>
          </motion.h2>
        </div>

        {/* شبكة البطاقات */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div 
              key={category.id}
              variants={cardVariants}
              className="bg-[#0a0f1c]/80 backdrop-blur-sm border border-slate-800/80 rounded-3xl p-8 hover:border-slate-700 hover:bg-[#0f172a] transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-blue-900/30 transition-all duration-300">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {category.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              
              {/* عرض المهارات كـ Tags */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-slate-900/50 text-slate-300 text-sm rounded-xl border border-slate-700/50 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;