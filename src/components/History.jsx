import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const History = () => {
  return (
    <section id="history" className="flex flex-col py-32 px-6 md:px-12 bg-[#F5F5EB] relative items-center">
      <div className="max-w-6xl w-full flex flex-col">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#023020] uppercase tracking-wider text-center">A Brief History</h2>
          <div className="w-24 h-1.5 bg-[#FDD017] mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col w-full relative pl-8 md:pl-0">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-[#023020]/10 -translate-x-1/2"></div>
          <div className="block md:hidden absolute left-0 top-0 bottom-0 w-1 bg-[#023020]/10 ml-[2.3rem]"></div>

          {[
            { year: "1967", text: "Northern Steel Re-rolling Mill Limited founded by Shafiuddin Ahmed and Tosrifa Khatoon." },
            { year: "1987", text: "Northern Corporation Limited (NCL) was formed, marking entry into RMG industry." },
            { year: "2000", text: "Fashion Asia Limited (FAL) joined the group." },
            { year: "2002", text: "Tosrifa Industries Limited (TIL) established as green-focused textile company." },
            { year: "2005", text: "Printers and Printers Limited (PPL) introduced for production efficiency." },
            { year: "2011", text: "TIL and NCL became public limited companies. Enviro Pac Limited introduced." },
            { year: "2015", text: "TIL listed on Dhaka and Chittagong Stock Exchanges." },
            { year: "2016", text: "LEED certification achieved. Major expansion project began." },
            { year: "2017", text: "FAL expansion project to increase capacity." },
            { year: "2018", text: "NTG Farms joined the group to diversify operations." }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUpVariant}
              className={`flex flex-col md:flex-row items-center w-full mb-12 relative ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
            >
               <div className="absolute left-0 md:left-1/2 w-8 h-8 rounded-full bg-[#FDD017] border-4 border-[#F5F5EB] shadow-lg -translate-x-1/2 z-10
                  md:flex hidden items-center justify-center"></div>
               <div className="absolute left-8 w-6 h-6 rounded-full bg-[#FDD017] border-4 border-[#F5F5EB] shadow-lg -translate-x-1/2 z-10
                  md:hidden flex items-center justify-center"></div>

               <div className={`w-full md:w-[45%] p-8 bg-white rounded-3xl shadow-xl border border-[#023020]/5 transition-transform hover:-translate-y-1 ${index % 2 === 0 ? 'ml-0 md:mr-10' : 'ml-0 md:ml-10'}`}>
                  <h3 className="text-3xl font-black text-[#023020] mb-3">{item.year}</h3>
                  <p className="text-[#023020]/80 text-lg font-medium">{item.text}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default History;
