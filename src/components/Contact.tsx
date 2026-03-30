import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, MessageCircle, Share2, Terminal } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Message sent! I will get back to you soon.');
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-black relative">
      <Toaster position="top-right" theme="dark" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Connect With <span className="text-blue-500">Castro</span>.</h2>
            <p className="text-lg text-white/50 mb-10">
              Open for opportunities in education, digital training, and curriculum development. Let's discuss how we can work together to innovate the learning experience.
            </p>

            <div className="space-y-6 mb-12">
              {[
                { icon: <Mail className="text-blue-400" />, label: 'Email', value: 'castro.odhiambo@university.ac.ke' },
                { icon: <Phone className="text-blue-400" />, label: 'Phone / WhatsApp', value: '+254 700 000 000' },
                { icon: <MapPin className="text-blue-400" />, label: 'Location', value: 'Kakamega / Nairobi, Kenya' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                  <div className="p-3 bg-blue-500/10 rounded-xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest mb-0.5">{item.label}</div>
                    <div className="text-base font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: <Share2 size={20} />, href: '#', label: 'LinkedIn' },
                { icon: <MessageCircle size={20} />, href: '#', label: 'WhatsApp' },
                { icon: <Terminal size={20} />, href: '#', label: 'GitHub' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-500 hover:text-white transition-all"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-white/5 border border-white/10 rounded-[2.5rem]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Castro Odhiambo"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Subject</label>
                <input
                  required
                  type="text"
                  placeholder="Academic Opportunity"
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can I help you?"
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-500/20"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};