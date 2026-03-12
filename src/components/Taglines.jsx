import React from 'react';

const Taglines = () => {
  return (
    <section className="bg-[#FDD017] py-12 flex justify-center text-[#023020]">
       <div className="flex flex-wrap justify-center gap-8 md:gap-16 max-w-7xl px-6 text-xl md:text-2xl font-black italic tracking-wider">
          <span>Find Your True North</span>
          <span className="hidden md:inline">•</span>
          <span>Every Stitch Matters</span>
          <span className="hidden md:inline">•</span>
          <span>Knit to Fit Your Life</span>
       </div>
    </section>
  );
};

export default Taglines;
