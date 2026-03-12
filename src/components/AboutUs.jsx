import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from "aos";
import "aos/dist/aos.css";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const AboutUs = () => {

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      easing: "ease-out-cubic"
    });
  }, []);

  return (
    <section id="about-us" className="flex flex-col items-center justify-center py-32 px-6 md:px-12 bg-[#F5F5EB] relative">
      <div className="max-w-5xl flex flex-col items-center text-center space-y-10">
         <motion.div 
           initial="hidden" 
           whileInView="visible" 
           viewport={{ once: true, margin: "-100px" }} 
           variants={fadeUpVariant}
           data-aos="fade-up"
         >
           <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#023020] uppercase tracking-wider">Who We Are</h2>
           <div className="w-24 h-1.5 bg-[#FDD017] mx-auto mb-10 rounded-full"></div>
           
           <div className="space-y-8 text-xl md:text-2xl leading-relaxed text-[#023020]/80 font-medium">
             <p data-aos="fade-up" data-aos-delay="100">
                Established in <span className="text-[#023020] font-bold text-3xl text-[#FDD017] drop-shadow-sm bg-[#023020] px-3 py-1 rounded-lg">1987</span>, <span className="text-[#023020] font-black uppercase text-2xl">Northern Corporation Ltd.</span> has spent decades mastering the art of garment manufacturing. We evolved from high quantity apparel to a specialized facility bridging classic reliability with modern performance.
             </p>

             <p className="text-3xl font-bold text-[#023020] mt-12 py-8 px-6 bg-[#023020]/5 rounded-2xl border-l-4 border-[#FDD017]" data-aos="zoom-in" data-aos-delay="200">
               "We don't just manufacture garments; we build the foundation for active, comfortable living."
             </p>

             <div className="pt-12 mt-12 border-t border-[#023020]/10 flex flex-col items-center" data-aos="fade-up" data-aos-delay="300">
                <h3 className="text-2xl font-bold text-[#023020] mb-8 uppercase tracking-widest bg-[#FDD017] px-6 py-2 rounded-full inline-block">Our Long Standing Buyers</h3>
                <p className="text-lg">We are trusted by industry-leading retail brands globally, maintaining strong, decade-long partnerships based on trust, quality compliance, and timely delivery across Europe, the Americas, and Asia.</p>

                <div className="flex flex-wrap justify-center gap-6 mt-8 opacity-60 pointer-events-none">
                   <div className="px-6 py-3 border-2 border-[#023020] rounded-xl font-black text-2xl" data-aos="fade-up" data-aos-delay="400">BRAND A</div>
                   <div className="px-6 py-3 border-2 border-[#023020] rounded-xl font-black text-2xl" data-aos="fade-up" data-aos-delay="500">BRAND B</div>
                   <div className="px-6 py-3 border-2 border-[#023020] rounded-xl font-black text-2xl" data-aos="fade-up" data-aos-delay="600">BRAND C</div>
                </div>
             </div>
           </div>
         </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;