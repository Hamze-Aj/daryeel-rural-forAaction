import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Landmark } from 'lucide-react';
import { CONTENT } from '../../constants/content';

const AboutUsSection: React.FC = () => {
  const cards = [
    {
      icon: <Target className="text-accent" size={32} />,
      title: "Our Mission",
      content: CONTENT.about.mission
    },
    {
      icon: <Users className="text-accent" size={32} />,
      title: "Community Driven",
      content: CONTENT.about.description
    },
    {
      icon: <Landmark className="text-accent" size={32} />,
      title: "Strategic Location",
      content: "Shaykosh is strategically located in the center of the Somali Regional State, providing essential services to students from seven different zones."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-4xl md:text-5xl font-bold mb-4"
          >
            About Daryeel
          </motion.h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="mb-6">{card.icon}</div>
              <h3 className="text-primary text-2xl font-bold mb-4">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.content}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-8 md:p-12 bg-primary rounded-3xl text-white flex flex-col md:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-6 italic">"Gacmo Wadajir bay Wax ku Gooyaan"</h3>
            <p className="text-xl text-blue-100 font-light leading-relaxed">
              Our slogan reminds us that "Hands together can accomplish anything." This spirit of unity drives our partnership with the Somali Diaspora in Minnesota, USA, and the local government to transform education for pastoralist children.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
             <div className="bg-white/10 p-6 rounded-2xl text-center">
                <div className="text-accent text-3xl font-bold mb-1">USA</div>
                <div className="text-sm uppercase tracking-wider">Diaspora Partner</div>
             </div>
             <div className="bg-white/10 p-6 rounded-2xl text-center">
                <div className="text-accent text-3xl font-bold mb-1">Somali</div>
                <div className="text-sm uppercase tracking-wider">Regional State</div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUsSection;
