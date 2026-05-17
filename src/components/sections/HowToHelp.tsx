import React from 'react';
import { motion } from 'framer-motion';
import { Heart, GraduationCap, HandHelping, Building2 } from 'lucide-react';
import { CONTENT } from '../../constants/content';

const HowToHelp: React.FC = () => {
  const icons = [Heart, GraduationCap, HandHelping, Building2];

  return (
    <section id="involved" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-4xl md:text-5xl font-bold mb-4"
          >
            How You Can Help
          </motion.h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CONTENT.howToHelp.options.map((option, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center group hover:bg-primary hover:text-white transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/20 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{option.title}</h3>
                <p className="text-gray-600 mb-8 group-hover:text-blue-100 transition-colors">
                  {option.description}
                </p>
                <button className="mt-auto text-accent font-bold flex items-center gap-2 group-hover:text-white transition-colors">
                  Get Started
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </motion.div>
            );
          })}
        </div>

        <div id="donate" className="mt-24 p-8 md:p-16 rounded-[3rem] bg-gray-900 text-white relative overflow-hidden">
           {/* Background decorative pattern */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -ml-32 -mb-32"></div>

           <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-2/3">
                 <h3 className="text-4xl font-bold mb-6">Make a Direct Impact Today</h3>
                 <p className="text-xl text-gray-300 mb-8 font-light leading-relaxed">
                    A funding gap of 8,940,000 ETB remains to complete all planned improvements at Shaykosh Boarding School. Your contribution, no matter the size, helps bridge this gap and ensures quality education for pastoralist children.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button className="bg-accent text-primary font-black py-4 px-12 rounded-full text-lg hover:bg-white hover:scale-105 transition-all shadow-xl">
                       Donate via Bank Transfer
                    </button>
                    <button className="bg-white/10 border border-white/20 text-white font-bold py-4 px-12 rounded-full text-lg hover:bg-white/20 transition-all">
                       Contact for Large Donations
                    </button>
                 </div>
              </div>
              <div className="lg:w-1/3 bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 w-full">
                 <div className="text-center mb-6">
                    <div className="text-4xl font-black text-accent mb-1">Target</div>
                    <div className="text-gray-400 uppercase tracking-widest text-sm">Improvement Fund</div>
                 </div>
                 <div className="h-4 bg-gray-800 rounded-full mb-4 overflow-hidden">
                    <div className="h-full bg-accent w-[34%] rounded-full relative">
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30 animate-pulse"></div>
                    </div>
                 </div>
                 <div className="flex justify-between text-sm font-bold">
                    <span className="text-accent">4.6M ETB Raised</span>
                    <span className="text-gray-400">13.5M ETB Goal</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default HowToHelp;
