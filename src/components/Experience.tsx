import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Teaching Practice Intern',
    organization: 'Masinde Muliro University / Local High Schools',
    period: '2023 - 2024',
    location: 'Kakamega, Kenya',
    description: 'Delivered engaging lessons in Mathematics and Computer Studies to high school students. Implemented digital learning tools and managed classroom interactions effectively.',
    achievements: [
      'Improved class average in Mathematics by 15%',
      'Integrated e-learning platforms for remote assignments',
      'Developed custom computer lab management guidelines'
    ]
  },
  {
    role: 'Digital Skills Trainer',
    organization: 'Freelance / Community Workshops',
    period: '2022 - Present',
    location: 'Remote / Nairobi',
    description: 'Conducting training sessions on essential digital tools including Microsoft Office, Canva, and basic video editing (CapCut) for students and small business owners.',
    achievements: [
      'Trained over 50+ students in Canva basics',
      'Created video tutorials for basic computer troubleshooting',
      'Provided one-on-one coding mentorship for beginners'
    ]
  },
  {
    role: 'Academic Research Assistant',
    organization: 'Educational Research Project',
    period: '2023',
    location: 'Masinde Muliro University',
    description: 'Assisted in data collection and analysis for a study on the correlation between digital infrastructure and school dropout rates in Western Kenya.',
    achievements: [
      'Conducted field interviews with 100+ stakeholders',
      'Analyzed survey data using Excel and SPSS',
      'Contributed to the final research report and presentation'
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional <span className="text-blue-500">Experience</span></h2>
          <p className="text-white/50 max-w-2xl">
            A track record of pedagogical excellence and digital innovation in various educational settings.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-12 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-white/20 transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-blue-500/20 rounded-2xl group-hover:bg-blue-500 transition-colors duration-500">
                    <Briefcase className="text-blue-400 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <div className="text-blue-400 font-medium">{exp.organization}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-white/40">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-lg text-white/60 mb-8 leading-relaxed max-w-4xl">
                {exp.description}
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                {exp.achievements.map((ach, j) => (
                  <div key={j} className="p-4 bg-white/5 border border-white/5 rounded-2xl text-sm text-white/80 font-medium">
                    {ach}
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