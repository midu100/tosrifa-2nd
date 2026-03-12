import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const CapacityInfo = () => {
  return (
    <section className="flex flex-col py-24 bg-[#FDD017] text-[#023020] relative overflow-hidden">
       <div className="absolute inset-0 bg-black/5 z-0" />
       <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12 z-10 w-full px-6">

          {/* Machines */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={fadeUpVariant} className="flex flex-col items-center px-10">
             
             <CountUp
               end={1300}
               duration={4.75}
               separator=","
               suffix="+"
               enableScrollSpy
               scrollSpyOnce
               className="text-6xl lg:text-8xl font-black mb-2 tracking-tighter"
             />

             <span className="text-2xl font-bold uppercase tracking-widest text-[#023020]/80">Machines</span>
          </motion.div>

          {/* Employees */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={fadeUpVariant} className="flex flex-col items-center px-10">
             
             <CountUp
               end={3000}
               duration={4.75}
               separator=","
               suffix="+"
               enableScrollSpy
               scrollSpyOnce
               className="text-6xl lg:text-8xl font-black mb-2 tracking-tighter"
             />

             <span className="text-2xl font-bold uppercase tracking-widest text-[#023020]/80">Employees</span>
          </motion.div>

          {/* Yearly Output */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={fadeUpVariant} className="flex flex-col items-center px-10">
             
             <CountUp
               start={0}
               end={30}
               duration={4.75}
               prefix="$"
               suffix="M"
               enableScrollSpy
               scrollSpyOnce
               className="text-6xl lg:text-8xl font-black mb-2 tracking-tighter"
             />

             <span className="text-2xl font-bold uppercase tracking-widest text-[#023020]/80">Yearly Output</span>
          </motion.div>

       </div>
    </section>
  );
};

export default CapacityInfo;