import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search, Video, FileText } from 'lucide-react';

const projects = [
  {
    title: 'Teaching Portfolio 2024',
    category: 'Education Pedagogy',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/73fc542e-7c39-4890-addd-ec33f7da453b/education-and-tech-integration-bfb19320-1774874538908.webp',
    description: 'A comprehensive collection of lesson plans, student feedback, and innovative teaching strategies used during teaching practice.',
    icon: <BookOpen size={20} />,
    tags: ['Lesson Plans', 'Pedagogy', 'Assessment'],
  },
  {
    title: 'School Dropout Research',
    category: 'Academic Research',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/73fc542e-7c39-4890-addd-ec33f7da453b/educational-research-analysis-8ae3d564-1774874544796.webp',
    description: 'A data-driven study investigating the socio-economic factors contributing to school dropout rates in Western Kenya.',
    icon: <Search size={20} />,
    tags: ['Research', 'Data Analysis', 'Sociology'],
  },
  {
    title: 'Digital Literacy Lessons',
    category: 'Tech Training',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/73fc542e-7c39-4890-addd-ec33f7da453b/digital-skills-training-3e0a5b4b-1774874546295.webp',
    description: 'A series of video tutorials and graphics designed to teach Canva and CapCut to beginners and fellow students.',
    icon: <Video size={20} />,
    tags: ['Canva', 'Video Editing', 'Workshops'],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Academic & <span className="text-blue-500">Practical Works</span></h2>
            <p className="text-white/50 max-w-lg">
              Showcasing my commitment to education, research, and the mastery of digital communication tools.
            </p>
          </motion.div>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white font-semibold flex items-center gap-2 hover:gap-3 transition-all underline underline-offset-8 decoration-blue-500"
          >
            Request Full Portfolio <FileText size={18} />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/30 transition-all duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute top-6 left-6 p-3 bg-blue-500 text-white rounded-2xl shadow-xl shadow-blue-500/20">
                  {project.icon}
                </div>
              </div>
              <div className="p-8">
                <div className="text-sm text-blue-400 font-semibold mb-2 uppercase tracking-wider">{project.category}</div>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2.5 py-1 bg-white/5 border border-white/5 rounded-full text-white/40 uppercase font-bold tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};