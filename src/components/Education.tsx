import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, School, Award } from 'lucide-react';

const courses = [
  'Advanced Mathematics',
  'Computer Studies & Programming',
  'Educational Psychology',
  'Curriculum Development',
  'Instructional Technology',
  'Educational Administration',
  'Methods of Teaching Science',
  'Linear Algebra & Calculus',
];

export const Education = () => {
  return (
    <section id="education" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Academic Journey</h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Building a strong foundation in both traditional education and modern technological pedagogical approaches.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 p-10 bg-white/5 border border-white/10 rounded-[2.5rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <GraduationCap size={120} className="text-blue-500" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-500/20 rounded-2xl">
                  <School className="text-blue-400" />
                </div>
                <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm">Masinde Muliro University</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Bachelor of Education (Science)</h3>
              <p className="text-xl text-white/70 mb-8 max-w-2xl">
                Specializing in Mathematics and Computer Studies. Focused on bridging the gap between theoretical science and practical classroom application.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                {courses.map((course, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <BookOpen size={18} className="text-blue-400" />
                    <span className="text-sm font-medium text-white/80">{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-[2.5rem] flex flex-col justify-between"
          >
            <div>
              <Award className="text-blue-400 mb-6" size={40} />
              <h3 className="text-2xl font-bold mb-4">Academic Excellence</h3>
              <p className="text-white/60 leading-relaxed mb-6">
                Committed to continuous learning and excellence in the fields of STEM education and digital literacy.
              </p>
              <ul className="space-y-4">
                {[
                  "Dean's List Recognition",
                  "Member of IT Club",
                  "Peer Mentor Program",
                  "Research Assistant"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="text-4xl font-bold text-white mb-1">2021-2025</div>
              <div className="text-sm text-white/40 uppercase tracking-widest font-semibold">Study Duration</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};