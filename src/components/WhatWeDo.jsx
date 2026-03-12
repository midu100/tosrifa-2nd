import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from "aos";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const WhatWeDo = () => {
  const [activeDo, setActiveDo] = useState(0);

  // AOS
  useEffect(() => {
    AOS.init();
  }, []);

  const whatWeDoData = [
    { 
      id: 0, title: "Knitwear", 
      desc: "Our core expertise lies in producing premium quality knitwear. From sophisticated daily basics to complex knits, we focus on perfect fit and long-lasting durability.", 
      img: "https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=1200&auto=format&fit=crop"
    },
    { 
      id: 1, title: "Sportswear", 
      desc: "Engineered for maximum performance, utilizing breathable, stretchable, and sweat-wicking advanced fabrics to support active lifestyles.", 
      img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop" 
    },
    { 
      id: 2, title: "Kids", 
      desc: "Gentle on the skin and tough on the playground. We ensure comfort, safety, and playability in every stitch using non-toxic, eco-friendly dyes.", 
      img: "https://images.unsplash.com/photo-1519238396346-68fb4f23b2dc?q=80&w=1200&auto=format&fit=crop" 
    },
    { 
      id: 3, title: "Sleepwear", 
      desc: "Unmatched night-time comfort crafted from the softest cotton blends, designed for a relaxing and peaceful night's sleep.", 
      img: "https://images.unsplash.com/photo-1610425712530-10900ccbcad3?q=80&w=1200&auto=format&fit=crop" 
    }
  ];

  return (
    <section id="what-we-do" className="flex flex-col py-32 px-6 md:px-12 bg-[#023020] text-[#F5F5EB] relative">
       <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="text-center mb-16">
             <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#FDD017] uppercase tracking-wider">What We Do</h2>
             <div className="w-24 h-1.5 bg-[#F5F5EB] mx-auto rounded-full"></div>
          </motion.div>

          <div className="flex flex-col md:flex-row w-full gap-8 bg-[#F5F5EB]/5 p-4 md:p-8 rounded-3xl border border-[#F5F5EB]/10">
             {/* Left side tabs */}
             <div className="w-full md:w-1/3 flex flex-col gap-4">
                {whatWeDoData.map((item, index) => (
                  <button data-aos="fade-up"data-aos-duration="1500"
                    key={item.id}
                    onClick={() => setActiveDo(index)}
                    className={`text-left px-8 py-5 text-xl font-bold rounded-2xl transition-all duration-300 shadow-md ${activeDo === index ? 'bg-[#FDD017] text-[#023020] scale-105' : 'bg-transparent text-[#F5F5EB]/70 border border-[#F5F5EB]/20 hover:bg-[#F5F5EB]/10 hover:text-[#FDD017]'}`}
                  >
                    {item.title}
                  </button>
                ))}
             </div>

             {/* Right side content showcase */}
             <div className="w-full md:w-2/3 h-[400px] sm:h-[500px] relative rounded-2xl overflow-hidden shadow-2xl bg-black">
                <AnimatePresence mode="wait">
                   <motion.div 
                     key={activeDo}
                     initial={{ opacity: 0, scale: 1.05 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 0.5 }}
                     className="absolute inset-0 w-full h-full"
                   >
                     <img src={whatWeDoData[activeDo].img} alt={whatWeDoData[activeDo].title} className="w-full h-full object-cover opacity-60" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                     
                     <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                        <motion.h3 
                          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                          className="text-4xl md:text-5xl font-black text-[#FDD017] mb-4"
                        >
                          {whatWeDoData[activeDo].title}
                        </motion.h3>
                        <motion.p 
                          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                          className="text-[#F5F5EB] text-lg md:text-xl max-w-2xl leading-relaxed font-light"
                        >
                          {whatWeDoData[activeDo].desc}
                        </motion.p>
                     </div>
                   </motion.div>
                </AnimatePresence>
             </div>
          </div>
       </div>
    </section>
  );
};

export default WhatWeDo;
