import React from 'react';
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const GithubIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.47-1.4 6.47-7.05 0-1.65-.5-3.03-1.3-4.1.13-.32.55-1.94-.12-4.03 0 0-1.05-.34-3.44 1.3A11.6 11.6 0 0 0 12 4.2c-1.05.0-2.1.15-3.1.44-2.4-1.64-3.44-1.3-3.44-1.3-.67 2.09-.25 3.71-.12 4.03-1.04 1.07-1.3 2.45-1.3 4.1 0 5.66 3.32 6.67 6.47 7.05-1.04.5-1.19 1.4-1.19 3.03v4"></path><path d="M4 19c-1.33.67-3.33.67-4 0"></path></svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const Footer = () => {
  return (
    <footer className="bg-background border-t border-primary/20 py-20 mt-10 relative z-10 overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Decorative top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_20px_rgba(0,255,65,0.8)]"></div>
      
      <div className="max-w-3xl mx-auto px-6 sm:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="flex flex-col items-center"
        >
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Establish Uplink</h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 font-light max-w-xl">
            Always open to discussing new opportunities, collaborations, or just chatting about AI and software architecture. Drop a line to sync up.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            <motion.a 
              whileHover={{ y: -5, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              href="https://github.com/devsavaliyade-pixel" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 text-slate-300 hover:text-primary transition-colors group"
            >
              <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all">
                <GithubIcon className="w-8 h-8" />
              </div>
              <span className="text-sm font-semibold tracking-wider uppercase">GitHub</span>
            </motion.a>
            <motion.a 
              whileHover={{ y: -5, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              href="https://www.linkedin.com/in/dev-savaliya-71b032240" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 text-slate-300 hover:text-primary transition-colors group"
            >
              <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all">
                <LinkedinIcon className="w-8 h-8" />
              </div>
              <span className="text-sm font-semibold tracking-wider uppercase">LinkedIn</span>
            </motion.a>
            <motion.a 
              whileHover={{ y: -5, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              href="mailto:devsavaliya@example.com" 
              className="flex flex-col items-center gap-3 text-slate-300 hover:text-primary transition-colors group"
            >
              <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all">
                <Mail className="w-8 h-8" />
              </div>
              <span className="text-sm font-semibold tracking-wider uppercase">Email</span>
            </motion.a>
          </div>
          
          <div className="pt-8 border-t border-white/10 w-full">
            <p className="text-sm text-slate-500 font-medium">
              &copy; {new Date().getFullYear()} Dev Savaliya. Core System Active.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
