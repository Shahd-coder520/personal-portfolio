"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  image: string;
  github_link: string;
  live_link?: string | null;
}

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
        const res = await fetch(`${apiUrl}/api/projects/`);
        if (!res.ok) {
          throw new Error("فشل الاتصال بالسيرفر");
        }
        const data: Project[] = await res.json();
        setProjects(data);
      } catch {
        setError("تعذر تحميل المشاريع حالياً. تأكد من تشغيل سيرفر الباك إند.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-[#030712] relative overflow-hidden font-sans" dir="rtl">
      
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-700/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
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
            <a href="https://github.com/Shahd-coder520" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors group">
              مشاهدة كل الأعمال
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </a>
          </motion.div>
        </div>

        {/* حالة التحميل */}
        {isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-[#0a0f1c]/50 border border-slate-800/80 rounded-3xl overflow-hidden animate-pulse">
                <div className="h-64 w-full bg-slate-800/70" />
                <div className="p-8 space-y-4">
                  <div className="h-6 bg-slate-800 rounded w-1/2" />
                  <div className="h-4 bg-slate-800/60 rounded w-full" />
                  <div className="h-4 bg-slate-800/60 rounded w-4/5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* حالة الخطأ */}
        {!isLoading && error && (
          <div className="bg-rose-950/30 border border-rose-800/50 text-rose-300 rounded-2xl p-6 text-center">
            {error}
          </div>
        )}

        {/* عرض المشاريع القادمة من Django API */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#0a0f1c]/50 backdrop-blur-sm border border-slate-800/80 rounded-3xl overflow-hidden group hover:border-slate-600 transition-all duration-500 flex flex-col"
              >
                <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] to-transparent z-10 opacity-60"></div>
                  
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-4 py-1.5 bg-[#030712]/80 backdrop-blur-md border border-slate-700/50 text-cyan-300 text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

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
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech, index) => (
                        <span key={index} className="text-xs font-medium text-slate-300 bg-slate-800/50 px-3 py-1 rounded-md border border-slate-700/30">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                        الكود المصدري
                        <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </a>

                      {project.live_link && (
                        <a href={project.live_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">
                          معاينة مباشرة
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Portfolio;