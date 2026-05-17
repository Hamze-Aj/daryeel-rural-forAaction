import React from 'react';
import { motion } from 'framer-motion';
import { Users, Droplets, BookOpen, TreePine, HeartHandshake } from 'lucide-react';
import { CONTENT } from '../../constants/content';

const ImpactSection: React.FC = () => {
  const impacts = [
    {
      icon: <Users size={40} />,
      value: CONTENT.impact.studentsSince2007,
      label: "Students Supported",
      description: "Empowering youth since 2007 across 7 different zones."
    },
    {
      icon: <Droplets size={40} />,
      value: "WASH",
      label: CONTENT.impact.latrinesBuilt,
      description: "Providing clean water and dignified sanitation facilities."
    },
    {
      icon: <BookOpen size={40} />,
      value: "Library",
      label: CONTENT.impact.libraryStatus,
      description: "A modern space for reading, research, and collaborative learning."
    },
    {
      icon: <TreePine size={40} />,
      value: CONTENT.impact.treesPlanted,
      label: "Trees Planted",
      description: "Creating a green, sustainable, and shaded campus environment."
    },
    {
      icon: <HeartHandshake size={40} />,
      value: "Incentives",
      label: CONTENT.impact.teacherIncentives,
      description: "Supporting dedicated educators with monthly financial top-ups."
    }
  ];

  return (
    <section id="impact" className="py-24 bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Measured Impact
          </motion.h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light">
            Through the generous support of the diaspora and local partners, we are achieving tangible results in the Somali Regional State.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {impacts.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="text-accent mb-6 bg-white/10 p-4 rounded-2xl">
                {item.icon}
              </div>
              <div className="text-3xl font-black mb-2 text-white">{item.value}</div>
              <div className="text-accent font-bold text-sm uppercase tracking-wider mb-4">{item.label}</div>
              <p className="text-blue-100 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-accent rounded-3xl p-8 md:p-12 text-primary flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="text-3xl font-bold mb-2">Ready to contribute to our mission?</h3>
            <p className="text-primary/80 text-lg">Your support directly funds school renovations and teacher incentives.</p>
          </div>
          <a
            href="#involved"
            className="bg-primary text-white font-bold py-4 px-10 rounded-full hover:bg-primary-dark transition-colors whitespace-nowrap shadow-xl"
          >
            Become a Partner
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;
