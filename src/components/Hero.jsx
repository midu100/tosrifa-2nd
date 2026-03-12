import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const Hero = () => {
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);
  const scaleHero = useTransform(scrollY, [0, 500], [1, 1.15]);

  const images = [
    "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?q=80&w=1920&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1920&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1920&auto=format&fit=crop"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-[#023020]"
    >
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ y: yHero }}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 0.6, scale: 1.15 }}
          exit={{ opacity: 0.2 }}
          transition={{ duration: 6, ease: "easeOut" }}
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${images[index]})` }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#023020] via-transparent to-[#023020]/40 opacity-90 z-0" />

      {/* Content */}
      <motion.div
        style={{ opacity: opacityHero }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full"
      >
        <motion.h1
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-black text-[#FDD017] mb-6 tracking-tight drop-shadow-2xl leading-none"
        >
          KNIT
          <span className="text-4xl md:text-6xl lg:text-8xl block text-[#F5F5EB]">
            TO FIT YOUR WORLD
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[#F5F5EB] text-xl md:text-3xl max-w-3xl font-light tracking-wide mt-4"
        >
          Engineering comfort, durability, and style since 1987.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex items-center justify-center flex-col animate-bounce text-[#FDD017]"
        >
          <span className="text-sm uppercase tracking-[0.3em] font-bold mb-3">
            Discover Northern
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#FDD017] to-transparent"></div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;