import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Laptop, Video, Presentation } from 'lucide-react';

const skillCategories = [
  {
    title: 'Teaching Skills',
    icon: <Presentation size={24} />,
    skills: [
      { name: 'Lesson Planning', level: 95 },
      { name: 'Classroom Management', level: 90 },
      { name: 'Student Assessment', level: 85 },
      { name: 'Curriculum Design', level: 80 },
    ],
  },
  {
    title: 'Technical Skills',
    icon: <Laptop size={24} />,
    skills: [
      { name: 'Microsoft Office', level: 95 },
      { name: 'Canva Design', level: 90 },
      { name: 'Python Basics', level: 75 },
      { name: 'Data Analysis', level: 80 },
    ],
  },
  {
    title: 'Digital Skills',
    icon: <Video size={24} />,
    skills: [
      { name: 'Content Creation', level: 85 },
      { name: 'AI Education Tools', level: 90 },
      { name: 'Video Editing (CapCut)', level: 80 },
      { name: 'LMS Management', level: 75 },
    ],
  },
  {
    title: 'Academic Core',
    icon: <BookOpen size={24} />,
    skills: [
      { name: 'Pure Mathematics', level: 90 },
      { name: 'Applied Statistics', level: 85 },
      { name: 'Computer Architecture', level: 80 },
      { name: 'Psychology of Learning', level: 90 },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Competencies & <span className="text-blue-500">Expertise</span></h2>
          <p className="text-white/50 max-w-xl mx-auto">
            A diverse toolkit blending educational excellence with modern digital proficiency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-white/5 border border-white/10 rounded-[2.5rem]"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-400">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold">{cat.title}</h3>
              </div>
              
              <div className="space-y-6">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-white/80">{skill.name}</span>
                      <span className="text-xs font-bold text-blue-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};