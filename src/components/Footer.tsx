import React from 'react';
import { Mail, MessageCircle, GraduationCap, Share2 } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-2">
              <GraduationCap className="text-blue-500" />
              Castro Odhiambo
            </div>
            <p className="text-white/40 text-sm">
              Aspiring Educator | Mathematics & Computer Studies Specialist
            </p>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: <Mail size={20} />, href: '#', label: 'Email' },
              { icon: <Share2 size={20} />, href: '#', label: 'LinkedIn' },
              { icon: <MessageCircle size={20} />, href: '#', label: 'WhatsApp' },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="p-3 bg-white/5 rounded-xl text-white/40 hover:text-white hover:bg-blue-500 transition-all"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/40 text-xs mb-1">
              &copy; {new Date().getFullYear()} Castro Odhiambo. All rights reserved.
            </p>
            <p className="text-white/20 text-[10px] uppercase tracking-widest">
              Built with React & Tailwind
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};