import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2 } from 'lucide-react';

const achievements = [
  {
    title: 'Top Student in Computer Studies Methods',
    description: 'Recognized for innovative approach to teaching complex programming concepts to high school students.',
    year: '2023',
    tag: 'Academic'
  },
  {
    title: 'Digital Literacy Workshop Lead',
    description: 'Developed and led a 4-week workshop for peers on integrating AI tools like ChatGPT into lesson planning.',
    year: '2024',
    tag: 'Leadership'
  },
  {
    title: 'Published Research Proposal',
    description: 'Analysis of digital divide impacts on school dropout rates in rural Kenya, presented at University Symposium.',
    year: '2023',
    tag: 'Research'
  }
];

export const FeaturedWork = () => {
  return (
    <section id="featured" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-blue-500">Achievements</span></h2>
            <p className="text-white/50 max-w-lg">
              Highlighting the milestones and breakthroughs that define my journey as an educator and technologist.
            </p>
          </motion.div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
            <Star className="text-yellow-400 fill-yellow-400" size={20} />
            <span className="text-sm font-semibold uppercase tracking-widest text-white/80">Key Milestones</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 hover:border-blue-500/30 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold rounded-full uppercase tracking-tighter">
                  {item.tag}
                </span>
                <span className="text-white/30 font-mono">{item.year}</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-white/60 leading-relaxed mb-8">
                {item.description}
              </p>
              
              <div className="flex items-center gap-2 text-white/40 text-sm font-medium">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>Verified Achievement</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};