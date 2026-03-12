import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#011a11] text-[#F5F5EB]/60 py-12 flex flex-col items-center">
       <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-[#F5F5EB] font-bold text-2xl tracking-wider select-none">
             <div className="w-10 h-10 rounded-full bg-[#FDD017] flex items-center justify-center text-[#023020] font-black">NC</div>
             <span>Northern Corp</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 font-medium text-sm md:text-base">
             <a href="#about-us" className="hover:text-[#FDD017] transition-colors">Who We Are</a>
             <a href="#what-we-do" className="hover:text-[#FDD017] transition-colors">What We Do</a>
             <a href="#products" className="hover:text-[#FDD017] transition-colors">Products</a>
             <a href="#work-life" className="hover:text-[#FDD017] transition-colors">Work Life</a>
             <a href="#contact" className="hover:text-[#FDD017] transition-colors">Contact</a>
          </div>
          
          <div className="text-sm text-center">
             © {new Date().getFullYear()} Northern Corporation Ltd. <br className="md:hidden"/> All rights reserved.
          </div>
       </div>
    </footer>
  );
};

export default Footer;
