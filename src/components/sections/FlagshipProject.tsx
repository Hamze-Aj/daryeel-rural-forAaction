import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, School, MapPin } from 'lucide-react';
import { CONTENT } from '../../constants/content';

const FlagshipProject: React.FC = () => {
  return (
    <section id="shaykosh" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="flex items-center gap-2 text-accent font-bold uppercase tracking-widest mb-4">
              <School size={20} />
              <span>Flagship Project</span>
            </div>
            <h2 className="text-primary text-4xl md:text-5xl font-bold mb-6">
              {CONTENT.flagship.name}
            </h2>
            <div className="flex items-start gap-2 text-gray-500 mb-8">
              <MapPin className="shrink-0 mt-1" size={18} />
              <span>{CONTENT.flagship.location}</span>
            </div>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              {CONTENT.flagship.history} It serves children from pastoralist households who face significant challenges in accessing quality education.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-primary text-3xl font-bold mb-1">{CONTENT.flagship.stats.totalStudents}</div>
                <div className="text-gray-500 text-sm">Current Students</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-primary text-3xl font-bold mb-1">{CONTENT.flagship.stats.girls}</div>
                <div className="text-gray-500 text-sm">Female Students</div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <GraduationCap className="text-accent" />
              Recent Infrastructure Improvements
            </h3>
            <ul className="space-y-4">
              {CONTENT.flagship.improvements.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-gray-200 shadow-lg">
                  <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop" alt="Library" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden bg-gray-200 shadow-lg">
                  <img src="https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?q=80&w=2070&auto=format&fit=crop" alt="Students" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl overflow-hidden bg-gray-200 shadow-lg">
                  <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop" alt="Classroom" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-gray-200 shadow-lg">
                   <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" alt="School" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Overlay stats badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent p-8 rounded-full shadow-2xl text-primary text-center w-40 h-40 flex flex-col justify-center items-center border-8 border-white">
              <div className="text-3xl font-black">7,102</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter leading-none">Students Helped<br/>Since 2007</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FlagshipProject;
