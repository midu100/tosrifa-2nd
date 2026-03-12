import React from 'react';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import WhatWeDo from '../components/WhatWeDo';
import CorePillars from '../components/CorePillars';
import CapacityInfo from '../components/CapacityInfo';
import History from '../components/History';
import WorkLife from '../components/WorkLife';
import Products from '../components/Products';
import Compliance from '../components/Compliance';
import Contact from '../components/Contact';
import Taglines from '../components/Taglines';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="flex flex-col w-full bg-[#F5F5EB] text-[#023020] overflow-hidden">
      <Hero />
      <AboutUs />
      <WhatWeDo />
      <CorePillars />
      <CapacityInfo />
      <History />
      <WorkLife />
      <Products />
      <Compliance />
      <Contact />
      <Taglines />
      <Footer />
    </div>
  );
};

export default Home;