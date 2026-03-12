import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Compliance = () => {
  return (
    <section className="flex flex-col items-center justify-center py-24 px-6 md:px-12 bg-[#F5F5EB] border-t-8 border-[#FDD017]">
       <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="mb-14 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#023020] uppercase tracking-wider">Global Compliance</h2>
          <p className="text-[#023020]/70 text-lg">Meeting the highest international standards</p>
       </motion.div>
       
       <div className="flex flex-row flex-wrap items-center justify-center gap-12 md:gap-24 opacity-80 pointer-events-none">
          <div data-aos="fade-right"data-aos-duration="1000" className="w-32 h-32 rounded-full border-[6px] border-[#023020] flex items-center justify-center font-bold text-xl text-[#023020] text-center p-4">LEED<br/>GOLD</div>
          <div data-aos="fade-right"data-aos-duration="1200" className="w-32 h-32 rounded-full border-[6px] border-blue-900 flex items-center justify-center font-bold text-xl text-blue-900 text-center p-4">WRAP</div>
          <div data-aos="fade-right"data-aos-duration="1500" className="w-auto h-24 rounded-lg flex items-center justify-center gap-3 font-bold text-2xl text-blue-600 px-6">
             <span className="text-4xl text-blue-400">⊕</span> BSCI
          </div>
          <div data-aos="fade-right"data-aos-duration="1800" className="w-auto h-24 rounded-lg flex items-center justify-center font-bold text-3xl text-pink-600 px-6">
             <span className="text-black">SMETA</span>
          </div>
       </div>
    </section>
  );
};

export default Compliance;
