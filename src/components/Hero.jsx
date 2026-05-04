import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center pt-20 pb-10 relative">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2,
              delayChildren: 0.1
            }
          }
        }}
        className="relative z-10"
      >
        <motion.h1 
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 15, stiffness: 100 } }
          }}
          className="text-5xl md:text-8xl font-extrabold text-white tracking-tighter mb-4 drop-shadow-lg"
        >
          Dev Savaliya<motion.span 
            animate={{ opacity: [0.5, 1, 0.5] }} 
            transition={{ duration: 2, repeat: Infinity }}
            className="text-primary text-glow"
          >.</motion.span>
        </motion.h1>
        
        <motion.h2 
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 15, stiffness: 100 } }
          }}
          className="text-2xl md:text-4xl text-slate-300 font-medium mb-6 tracking-tight"
        >
          Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300 font-semibold drop-shadow-sm">AI-Driven</span> Software and Data Systems.
        </motion.h2>
        
        <motion.p 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 15, stiffness: 100 } }
          }}
          className="max-w-2xl text-lg text-slate-400 mb-10 leading-relaxed font-light"
        >
          M.Sc. student in Computational Modelling and Simulation at TU Dresden. Experienced in building practical, data-driven solutions spanning Generative AI, Large Language Models, and Service-Oriented Architecture.
        </motion.p>
        
        <motion.div 
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: { opacity: 1, scale: 1, transition: { type: 'spring', damping: 15, stiffness: 100 } }
          }}
          className="flex flex-wrap gap-6"
        >
          <motion.a 
            href="#projects" 
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-primary text-black rounded-lg font-bold transition-all hover:shadow-[0_0_25px_rgba(0,255,65,0.5)] focus:outline-none"
          >
            View Projects
          </motion.a>
          <motion.a 
            href="#research" 
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-transparent border-2 border-primary/50 text-primary rounded-lg font-bold transition-all hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] focus:outline-none"
          >
            Read Research
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
