import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const CorePillars = () => {
  return (
    <section id="pillars" className="flex flex-col py-32 px-6 md:px-12 bg-[#F5F5EB] text-[#023020]">
      <div className="max-w-7xl mx-auto flex flex-col w-full">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#023020] uppercase tracking-wider">Our Core Pillars</h2>
          <div className="w-24 h-1.5 bg-[#FDD017] mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-10">
          {[
            { num: "35+", title: "Decades of Expertise", text: "Refined manufacturing processes ensure consistency and excellence at every scale." },
            { num: "★", title: "Uncompromising Quality", text: "From premium yarns to rigorous quality control, delivering garments that stand the test of time." },
            { num: "⚡", title: "Future Innovation", text: "Adapting to trends utilizing state-of-the-art tech for high-performance and comfort wear." }
          ].map((pillar, i) => (
             <motion.div 
               key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
               className="flex-1 min-w-[300px] flex flex-col items-center text-center p-10 rounded-3xl bg-white border border-[#023020]/10 transition-transform hover:-translate-y-2 hover:shadow-2xl duration-300 shadow-lg"
             >
               <div className="w-20 h-20 rounded-full bg-[#FDD017] flex items-center justify-center text-[#023020] text-4xl font-bold mb-6">{pillar.num}</div>
               <h3 data-aos="fade-up"data-aos-duration="1200" className="text-2xl font-bold text-[#023020] mb-4">{pillar.title}</h3>
               <p data-aos="fade-up"data-aos-duration="1500" className="text-[#023020]/80 leading-relaxed text-lg">{pillar.text}</p>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CorePillars;
