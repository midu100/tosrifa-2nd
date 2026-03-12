import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const navItems = ["Home", "About Us", "Pillars", "History", "Products"];

  return (
    <>
      {/* Navbar Container */}
      <motion.nav 
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" }
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center w-full px-4"
      >
        <div className="flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-full bg-[#023020]/75 backdrop-blur-lg border border-[#FDD017]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300">
          
          {/* Logo */}
          <div className="flex items-center gap-3 text-[#F5F5EB] font-bold text-xl tracking-wider select-none cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-[#FDD017] flex items-center justify-center text-[#023020] font-black shadow-[0_0_10px_rgba(253,208,23,0.5)]">
              NC
            </div>
            <span className="hidden sm:block">Northern Tosrifa</span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-2 text-[#F5F5EB] font-medium">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="relative px-4 py-2 text-sm rounded-full transition-all duration-300 ease-out hover:text-[#FDD017] hover:bg-white/10"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:block px-6 py-2.5 rounded-full bg-[#FDD017] text-[#023020] font-bold text-sm shadow-lg transition-transform duration-300 hover:scale-105"
          >
            Contact Us
          </a>

          {/* Mobile Button */}
          <button
            className="md:hidden text-[#FDD017] p-2 focus:outline-none"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#023020]/95 backdrop-blur-2xl z-40 flex flex-col items-center justify-center space-y-6 text-[#F5F5EB] text-2xl font-medium"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setOpen(false)}
                className="px-6 py-3 rounded-xl hover:text-[#FDD017] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="px-10 py-4 mt-8 rounded-full bg-[#FDD017] text-[#023020] font-bold shadow-[0_0_20px_rgba(253,208,23,0.4)]"
            >
              Contact Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}