import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const workLifeData = [
  { title: "Prayer Rooms", desc: "Separate prayer rooms for male and female employees, fully equipped for spiritual practice with an Imam available to lead prayers.", icon: "🕌" },
  { title: "Medical Service", desc: "Comprehensive on-site medical services with skilled doctors, free treatment, medications, and psychological support.", icon: "⚕️" },
  { title: "Dining", desc: "Spacious, well-equipped dining areas with large TVs and free, healthy meals prepared in separate kitchens.", icon: "🍽️" },
  { title: "Daycare Center", desc: "A safe, engaging environment for employees' children, stocked with toys, ensuring complete peace of mind.", icon: "🧸" },
  { title: "Equality", desc: "Equal opportunity for all genders, fostering a thriving, inclusive work environment with proactive anti-discrimination policies.", icon: "⚖️" },
  { title: "Professional Dev", desc: "Robust framework of training programs and mentorship opportunities for continuous capability and skill enhancement.", icon: "📈" }
];

const WorkLife = () => {
  return (
    <section id="work-life" className="flex flex-col py-32 px-6 md:px-12 bg-[#023020] text-[#F5F5EB] border-t-8 border-[#FDD017]">
       <div className="max-w-7xl mx-auto flex flex-col w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-center mb-20">
             <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#FDD017] uppercase tracking-wider">Employee Work Life</h2>
             <p className="text-xl text-[#F5F5EB]/80 mb-6 font-light">Supporting well-being and diversity in our organization</p>
             <div className="w-24 h-1.5 bg-[#F5F5EB] mx-auto rounded-full"></div>
          </motion.div>

          <div data-aos="fade-up"data-aos-duration="1500" className="flex flex-row flex-wrap justify-center gap-8">
             {workLifeData.map((item, idx) => (
                <motion.div 
                  key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
                  className="w-full sm:w-[45%] lg:w-[30%] flex flex-col items-center text-center bg-[#F5F5EB]/5 p-8 rounded-3xl border border-[#FDD017]/20 hover:bg-[#F5F5EB]/10 transition-all duration-300"
                >
                   <div className="text-5xl mb-6">{item.icon}</div>
                   <h3 className="text-2xl font-bold text-[#FDD017] mb-4">{item.title}</h3>
                   <p className="text-[#F5F5EB]/70 font-light text-md leading-relaxed">{item.desc}</p>
                </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
};

export default WorkLife;
