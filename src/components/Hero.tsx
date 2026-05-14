import { motion } from "framer-motion";
import { ArrowRight, Twitter, Instagram, Github, Linkedin, Quote } from "lucide-react";
import foto from "../assets/foto.jpeg";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-16 grid-bg">
      <div className="max-w-6xl mx-auto px-6 relative">

        {/* Heading */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-zinc-600 font-medium mb-4"
          >
            <div className="w-8 h-[1px] bg-accent" />
            Hello There!
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tight mb-4"
          >
            I'm{" "}
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Faijan Anwar
            </span>
            <span className="inline-block ml-2">✨</span>
          </motion.h1>
        </div>

        <div className="relative max-w-4xl mx-auto">

          {/* Left Side */}
          <div className="absolute left-0 top-1/4 z-10 hidden lg:block space-y-8 max-w-[200px]">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
              <Quote className="text-accent mb-4" size={24} fill="currentColor" />
              <p className="text-[13px] leading-relaxed text-zinc-600 font-medium italic">
                Faijan's Remarkable Design Transformed Our Website - Highly Recommended!
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`}
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                ))}
              </div>

              <div>
                <p className="text-sm font-bold">150+ Reviews (4.9 of 5)</p>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                  Reviews from Valued Clients
                </p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="absolute right-0 top-1/4 z-10 hidden lg:block space-y-6 text-right">

            {/* Tags */}
            <div className="flex flex-wrap justify-end gap-2 max-w-[200px]">
              {[
                "React Developer",
                "UI Designer",
                "Web Developer",
                "JavaScript",
                "Portfolio Design",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-[11px] font-bold bg-black text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Social Icons */}
            <div className="space-y-4">
              <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
                Follow Me
              </p>

              <div className="flex justify-end gap-3">

                <a
                  href="https://twitter.com/@FAIJANANWAR"

                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white border border-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-accent hover:text-white transition-all"
                >
                  <Twitter size={14} />
                </a>

                <a
                  href="https://www.instagram.com/anwar_faiz_/"

                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white border border-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-accent hover:text-white transition-all"
                >
                  <Instagram size={14} />
                </a>

                <a
                  href="https://github.com/FAIJANANWAR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white border border-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-accent hover:text-white transition-all"
                >
                  <Github size={14} />
                </a>

                <a
                  href="https://www.linkedin.com/in/faijan-anwar-20654b243/"

                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white border border-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-accent hover:text-white transition-all"
                >
                  <Linkedin size={14} />
                </a>

              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative flex justify-center hover:scale-105 transition-transform duration-500">
            <div className="relative w-[220px] sm:w-[300px] md:w-[450px] aspect-square mx-auto overflow-hidden rounded-full">

              <div className="absolute inset-0 bg-accent rounded-full scale-[0.85] translate-y-6 md:translate-y-8" />

              <motion.img
                src={foto}
                alt="Faijan Anwar"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1.1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 w-full h-full object-cover object-top"
              />

            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-12 relative z-20">

            <button className="bg-black/90 backdrop-blur-lg text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-accent hover:scale-105 transition-all duration-300 group shadow-xl">
              Portfolio
              <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                <ArrowRight size={14} className="-rotate-45" />
              </div>
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-white text-black border-2 border-zinc-100 px-8 py-4 rounded-full font-bold hover:border-black transition-all shadow-xl"
            >
              Hire Me
            </button>

          </div>

        </div>
      </div>

    </section>
  );
};
