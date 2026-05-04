import React from 'react';
import { motion } from 'framer-motion';

const GithubIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.47-1.4 6.47-7.05 0-1.65-.5-3.03-1.3-4.1.13-.32.55-1.94-.12-4.03 0 0-1.05-.34-3.44 1.3A11.6 11.6 0 0 0 12 4.2c-1.05.0-2.1.15-3.1.44-2.4-1.64-3.44-1.3-3.44-1.3-.67 2.09-.25 3.71-.12 4.03-1.04 1.07-1.3 2.45-1.3 4.1 0 5.66 3.32 6.67 6.47 7.05-1.04.5-1.19 1.4-1.19 3.03v4"></path><path d="M4 19c-1.33.67-3.33.67-4 0"></path></svg>
);

const projects = [
  {
    title: 'Keystone',
    isCenterpiece: true,
    badge: 'Production Level',
    description: 'An operational AI brain for property management, developed during a high-pressure hackathon. It turns fragmented communication into a living context layer, proactively surfacing actionable signals.',
    tech: ['Python', 'FastAPI', 'PostgreSQL (pgvector)', 'Docker'],
    link: 'https://github.com/devsavaliyade-pixel/Keystone'
  },
  {
    title: 'Medical Chatbot',
    isCenterpiece: false,
    description: 'An LLM-based QA system utilizing Hugging Face Transformers, LangChain, FAISS, and RAG for semantic similarity search in medical contexts.',
    tech: ['LangChain', 'FAISS', 'Transformers'],
    link: 'https://github.com/devsavaliyade-pixel/medical_chatbot'
  },
  {
    title: 'Virtual Desktop Assistant',
    isCenterpiece: false,
    description: 'A voice-command system manager utilizing NLP, speech recognition, and text-to-speech to automate complex desktop operations.',
    tech: ['NLP', 'Speech Recognition'],
    link: null
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 border-t border-white/5 relative z-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h3 
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
          }}
          className="text-3xl font-bold text-white mb-12 tracking-tight flex items-center gap-3"
        >
          <span className="text-primary font-mono opacity-80 text-xl">03.</span> Featured Projects
        </motion.h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 60, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.5, duration: 1 } }
              }}
              whileHover={{ 
                y: -12, 
                scale: 1.03, 
                rotateX: 2,
                rotateY: -2,
                transition: { type: "spring", stiffness: 400, damping: 12 } 
              }}
              className={`p-8 flex flex-col h-full group transform-gpu ${project.isCenterpiece ? 'enterprise-card-gold md:col-span-2' : 'enterprise-card'}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-4">
                    <h4 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h4>
                    {project.isCenterpiece && (
                      <motion.span 
                        animate={{ boxShadow: ['0 0 5px rgba(255,215,0,0.2)', '0 0 15px rgba(255,215,0,0.6)', '0 0 5px rgba(255,215,0,0.2)'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="px-3 py-1 text-xs font-bold bg-highlight/20 text-highlight border border-highlight/40 rounded-full"
                      >
                        {project.badge}
                      </motion.span>
                    )}
                  </div>
                </div>
                {project.link && (
                  <motion.a 
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full"
                    aria-label={`View ${project.title} source code`}
                  >
                    <GithubIcon className="w-6 h-6" />
                  </motion.a>
                )}
              </div>
              
              <p className="text-slate-300 text-base leading-relaxed flex-grow mb-8 font-light">
                {project.description}
              </p>
              
              {project.tech && project.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, tIdx) => (
                    <motion.span 
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,255,65,0.1)' }}
                      key={tIdx} 
                      className="px-3 py-1.5 bg-white/5 border border-white/10 text-primary text-xs font-medium rounded-md drop-shadow-sm cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
