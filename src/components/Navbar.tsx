import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
  ];

  const handleScroll = (href: string) => {
    const section = document.querySelector(href);
    section?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-6 left-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white/80 backdrop-blur-md py-3 px-8 rounded-full border border-zinc-100 shadow-sm flex justify-between items-center">

          {/* Logo */}
          <button
            onClick={() => handleScroll("#home")}
            className="flex items-center gap-2 text-xl font-display font-bold"
          >
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm">
              F
            </div>
            Faijan.
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScroll(link.href)}
                className="text-[13px] font-medium text-zinc-600 hover:text-accent transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleScroll("#contact")}
              className="bg-black text-white px-6 py-2.5 rounded-full text-[13px] font-semibold hover:bg-accent transition-all duration-300"
            >
              Contact Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-6 right-6 mt-2 bg-white rounded-3xl border border-zinc-100 p-6 lg:hidden flex flex-col space-y-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScroll(link.href)}
              className="text-base font-semibold text-left"
            >
              {link.name}
            </button>
          ))}

          <button
            onClick={() => handleScroll("#contact")}
            className="bg-black text-white px-6 py-3 rounded-xl text-center font-bold"
          >
            Contact Me
          </button>
        </motion.div>
      )}
    </nav>
  );
};
