import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Lightbulb, Target, Sparkles } from 'lucide-react';

const coreValues = [
  { icon: <GraduationCap className="text-blue-400" />, title: 'Pedagogy', desc: 'Modern teaching methods at Masinde Muliro University.' },
  { icon: <Target className="text-purple-400" />, title: 'STEM', desc: 'Specializing in Mathematics & Computer Studies.' },
  { icon: <Lightbulb className="text-yellow-400" />, title: 'Innovation', desc: 'Integrating digital tools into curriculum.' },
  { icon: <Sparkles className="text-green-400" />, title: 'Literacy', desc: 'Promoting digital literacy in local schools.' },
];

export const About = () => {
  return (
    <section id="about" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Passionate About <span className="text-blue-500">Education</span> & Technology
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Currently pursuing a Bachelor of Education (Science) at Masinde Muliro University of Science and Technology, I am dedicated to revolutionizing how students interact with Mathematics and Computer Studies.
            </p>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              My journey is fueled by a belief that technology, when applied with sound pedagogical principles, can bridge educational gaps and unlock potential. I focus on making complex concepts accessible, engaging, and relevant for today's digital generation.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {[
                { label: 'University', value: 'MMUST' },
                { label: 'Major', value: 'Math & CS' },
                { label: 'Year', value: '4th Year' },
                { label: 'Projects', value: '15+' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {coreValues.map((card, i) => (
              <div
                key={i}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-blue-500/30 transition-all group"
              >
                <div className="mb-4 p-3 bg-white/5 rounded-2xl w-fit group-hover:bg-blue-500/10 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};