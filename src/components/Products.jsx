import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Products = () => {
  return (
    <section id="products" className="flex flex-col py-32 px-6 md:px-12 bg-[#F5F5EB]">
       <div className="max-w-7xl mx-auto w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="text-center mb-20">
             <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#023020] uppercase tracking-wider">Premium Fabrics</h2>
             <div className="w-24 h-1.5 bg-[#FDD017] mx-auto rounded-full"></div>
          </motion.div>

          <div className="flex flex-row flex-wrap justify-center gap-6">
             {[
               { name: "French Terry", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8zS1n_9JfvhX_9i1Jx2sSAW11k8j3wnWb-g&s" },
               { name: "Interlock Fabric", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMmOlodZ8TGrinQRkBhexJaHKse3-47ROx7w&s" },
               { name: "Rib Fabric", img: "https://images.pexels.com/photos/372176/pexels-photo-372176.jpeg" },
               { name: "Pique", img: "https://images.pexels.com/photos/264726/pexels-photo-264726.jpeg" },
               { name: "Fleece Fabric", img: "https://images.pexels.com/photos/262039/pexels-photo-262039.jpeg" },
               { name: "Jersey", img: "https://images.pexels.com/photos/10095953/pexels-photo-10095953.jpeg" },
               { name: "Poly Fleece", img: "https://images.pexels.com/photos/14581468/pexels-photo-14581468.jpeg" },
               { name: "Knit Polyester", img: "https://images.pexels.com/photos/3094437/pexels-photo-3094437.jpeg" },
             ].map((fabric, idx) => (
               <motion.div 
                 key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
                 className="flex flex-col rounded-2xl overflow-hidden w-[280px] sm:w-[320px] bg-white border border-[#023020]/10 shadow-xl group flex-grow max-w-[400px]"
               >
                 <div className="h-48 w-full overflow-hidden rounded-t-2xl relative">
                    <img src={fabric.img} alt={fabric.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-[#023020]/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500"></div>
                 </div>
                 <div className="p-6">
                    <h4 className="text-xl font-bold text-[#023020] text-center">{fabric.name}</h4>
                 </div>
               </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
};

export default Products;
