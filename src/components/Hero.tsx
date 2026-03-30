import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MessageCircle, FileText, Share2, Terminal } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/73fc542e-7c39-4890-addd-ec33f7da453b/modern-classroom-technology-cf83446b-1774874541225.webp')`,
          filter: 'brightness(0.2)'
        }}
      />
      
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-400 uppercase bg-blue-400/10 border border-blue-400/20 rounded-full">
            Future Educator | Tech Innovator
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight">
            Castro <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Odhiambo</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed">
            Aspiring Educator specializing in <span className="text-white font-semibold">Mathematics & Computer Studies</span>. Passionate about empowering the next generation through technology and innovative teaching methods.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="group px-8 py-4 bg-blue-600 text-white rounded-full font-bold flex items-center gap-2 hover:bg-blue-500 transition-all duration-300 shadow-lg shadow-blue-500/20"
            >
              View My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold hover:bg-white/10 transition-all"
            >
              Contact Me
            </a>
            
            <div className="flex items-center gap-3 ml-0 sm:ml-4">
              {[
                { icon: <Share2 size={20} />, href: '#', label: 'LinkedIn' },
                { icon: <MessageCircle size={20} />, href: '#', label: 'WhatsApp' },
                { icon: <FileText size={20} />, href: '#', label: 'CV' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-blue-500 hover:text-white transition-all group"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-white/30">Explore Portfolio</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
};