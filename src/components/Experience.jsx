import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Generative AI Engineer (Intern)',
    company: 'Algoscript Software Pvt. Ltd.',
    description: 'Developed AI-driven applications using Python and LLMs. Built and optimized chatbot systems leveraging Retrieval-Augmented Generation (RAG) and vector databases.'
  },
  {
    role: 'Data Analyst',
    company: 'CSR BOX (Powered by IBM)',
    description: 'Executed comprehensive data collection and processing. Designed structured reports and data visualizations to guide project strategies.'
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 border-t border-white/5 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-3xl font-bold text-white mb-12 tracking-tight flex items-center gap-3">
          <span className="text-primary font-mono opacity-80 text-xl">02.</span> Experience
        </h3>
        
        <div className="space-y-10">
          {experiences.map((exp, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, type: "spring", bounce: 0.4, delay: idx * 0.15 }}
              key={idx} 
              className="relative pl-12 md:pl-0 group"
            >
              <div className="md:grid md:grid-cols-4 md:gap-12 items-start relative before:absolute before:left-[11px] md:before:left-auto md:before:-left-8 before:top-3 before:bottom-[-3rem] before:w-[2px] before:bg-white/10 last:before:hidden">
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-background border-2 border-primary z-10 group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(0,255,65,1)] group-hover:scale-125 transition-all duration-300"></div>

                <div className="md:col-span-1 mb-3 md:mb-0 pt-1 pl-2 md:pl-0">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-widest drop-shadow-[0_0_5px_rgba(0,255,65,0.3)]">{exp.company}</h4>
                </div>
                <motion.div 
                  whileHover={{ y: -5, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                  className="md:col-span-3 enterprise-card p-6 md:p-8 hover:shadow-[0_0_30px_rgba(0,255,65,0.15)]"
                >
                  <div className="flex flex-col">
                    <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-highlight transition-colors duration-300">{exp.role}</h4>
                    <p className="text-slate-300 text-base leading-relaxed font-light">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
