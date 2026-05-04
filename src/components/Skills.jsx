import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'SQL', 'PowerShell']
  },
  {
    title: 'AI, Data & Machine Learning',
    skills: ['Generative AI', 'Large Language Models (LLMs)', 'Retrieval-Augmented Generation (RAG)', 'NLP', 'Machine Learning (Basics)', 'Vector Databases', 'Data Engineering', 'Data Analysis & Visualization']
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['LangChain', 'Hugging Face Transformers', 'FAISS', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'TensorFlow (Basics)', 'PyTorch (Basics)', 'Streamlit']
  },
  {
    title: 'Web Development',
    skills: ['Frontend: React.js, HTML, CSS', 'Backend: Node.js, Express.js']
  },
  {
    title: 'Tools, Cloud & Infrastructure',
    skills: ['Docker', 'Git', 'Linux', 'Cloud Computing Basics', 'API Integration']
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'SQL', 'PostgreSQL (pgvector)']
  },
  {
    title: 'Core Concepts & Architecture',
    skills: ['Object-Oriented Programming', 'Smart Automation & AI Agents', 'Operating Systems', 'Computer Network Architecture', 'System Documentation', 'Information Security']
  },
  {
    title: 'Soft Skills',
    skills: ['Structured Working Style', 'Teamwork', 'Analytical Thinking', 'Proactive & Friendly Communication']
  },
  {
    title: 'Languages',
    skills: ['English (C1)', 'German (B1)']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", bounce: 0.5 } }
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 border-t border-white/5 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-3xl font-bold text-white mb-12 tracking-tight flex items-center gap-3">
          <span className="text-primary font-mono opacity-80 text-xl">01.</span> Skills & Core Competencies
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx} 
              className="flex flex-col category-card group"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, delay: idx * 0.1 } }
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, transition: { type: "spring", stiffness: 400 } }}
            >
              <h4 className="text-sm font-bold text-highlight uppercase tracking-widest mb-6 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)] group-hover:text-primary transition-colors duration-300 border-b border-white/10 pb-3">
                {category.title}
              </h4>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {category.skills.map((skill, sIdx) => (
                  <motion.span 
                    variants={itemVariants}
                    key={sIdx} 
                    className="skill-badge px-4 py-2"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
