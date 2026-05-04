import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';

const Research = () => {
  return (
    <section id="research" className="py-20 border-t border-white/5 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
          }
        }}
      >
        <motion.h3 
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
          }}
          className="text-3xl font-bold text-white mb-12 tracking-tight flex items-center gap-3"
        >
          <span className="text-primary font-mono opacity-80 text-xl">04.</span> Research & Publications
        </motion.h3>
        
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 50, scale: 0.95 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
          }}
          whileHover={{ scale: 1.02, y: -10, transition: { type: "spring", stiffness: 300, damping: 15 } }}
          className="enterprise-card p-8 md:p-10 group cursor-pointer relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl shrink-0 group-hover:shadow-[0_0_20px_rgba(0,255,65,0.3)] transition-all">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            
            <div className="flex-1">
              <a 
                href="https://ijnrd.org/viewpaperforall.php?paper=IJNRD2507003" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <h4 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-tight drop-shadow-md">
                  Generative Intelligence in AI-Driven Software Engineering: Making Code Generation and Project Management Better
                </h4>
              </a>
              <p className="text-sm font-semibold text-highlight mb-6 uppercase tracking-wider drop-shadow-[0_0_5px_rgba(255,215,0,0.3)]">
                International Journal of Novel Research and Development (IJNRD) <span className="mx-3 text-slate-600">|</span> Vol 10, Issue 7, July 2025
              </p>
              
              <div className="bg-white/5 border border-white/5 rounded-xl p-6 mb-6 backdrop-blur-sm">
                <p className="text-slate-300 text-base italic leading-relaxed font-light">
                  "Explores the integration of generative AI and LLMs to optimize the software development lifecycle, enhancing code quality, bug detection, and automated project management."
                </p>
              </div>
              
              <a 
                href="https://ijnrd.org/viewpaperforall.php?paper=IJNRD2507003" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-bold text-primary hover:text-white transition-colors"
              >
                Read Full Paper
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Research;
