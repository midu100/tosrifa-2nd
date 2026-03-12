import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Contact = () => {
  return (
    <section id="contact" className="flex flex-col py-32 px-6 md:px-12 bg-[#023020] text-[#F5F5EB] relative overflow-hidden">
       <div className="max-w-5xl mx-auto w-full flex flex-col items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-center mb-16">
             <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#FDD017] uppercase tracking-wider">Contact Us</h2>
             <div className="w-24 h-1.5 bg-[#F5F5EB] mx-auto rounded-full"></div>
          </motion.div>

          <div className="flex flex-col md:flex-row w-full justify-between gap-12 bg-[#F5F5EB]/5 p-12 rounded-3xl border border-[#FDD017]/20 shadow-2xl">
             <div className="flex-1 flex flex-col gap-8">
                <div className="flex items-start gap-4">
                   <span className="text-3xl">📍</span>
                   <div>
                      <h4 data-aos="fade-up"data-aos-duration="1100" className="text-2xl font-bold text-[#FDD017] mb-2">Location</h4>
                      <p data-aos="fade-up"data-aos-duration="1300" className="text-lg text-[#F5F5EB]/80">Holding No- 4/2A, 11th Floor,<br/>Road No: 1, Block- J, Baridhara,<br/>Dhaka- 1212, Bangladesh</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <span className="text-3xl">🕒</span>
                   <div>
                      <h4 data-aos="fade-up"data-aos-duration="1100" className="text-2xl font-bold text-[#FDD017] mb-2">Work Hours</h4>
                      <p data-aos="fade-up"data-aos-duration="1300" className="text-lg text-[#F5F5EB]/80">Sunday - Thursday<br/>9:00 AM - 6:00 PM</p>
                   </div>
                </div>
             </div>

             <div className="flex-1 flex flex-col gap-8">
                <div className="flex items-start gap-4">
                   <span className="text-3xl">📞</span>
                   <div>
                      <h4 data-aos="fade-up"data-aos-duration="1100" className="text-2xl font-bold text-[#FDD017] mb-2">Phone Numbers</h4>
                      <p data-aos="fade-up"data-aos-duration="1300" className="text-lg text-[#F5F5EB]/80">+880 2 1234 5678<br/>+880 2 8765 4321</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <span className="text-3xl">✉️</span>
                   <div>
                      <h4 data-aos="fade-up"data-aos-duration="1100" className="text-2xl font-bold text-[#FDD017] mb-2">Email</h4>
                      <p data-aos="fade-up"data-aos-duration="1300" className="text-lg text-[#F5F5EB]/80 hover:text-[#FDD017] cursor-pointer">info@northerncorp.com<br/>sales@northerncorp.com</p>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
};

export default Contact;
