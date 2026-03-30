import React from 'react';
import { motion } from 'framer-motion';
import { Quote as QuoteIcon } from 'lucide-react';

export const Quote = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center justify-center p-4 bg-white/5 rounded-full mb-10">
            <QuoteIcon className="text-blue-500" size={32} />
          </div>
          
          <blockquote className="text-3xl md:text-5xl font-serif font-light italic leading-tight text-white/90 mb-10">
            "Education is the most powerful weapon which you can use to change the world. Technology is just a tool. In terms of getting the kids working together and motivating them, the teacher is the most important."
          </blockquote>
          
          <cite className="not-italic block">
            <span className="text-xl font-bold text-white block mb-1">Inspired by Nelson Mandela & Bill Gates</span>
            <span className="text-sm text-blue-400 font-semibold tracking-widest uppercase">Philosophy of Teaching</span>
          </cite>
        </motion.div>
      </div>
    </section>
  );
};