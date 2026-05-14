import { motion } from "motion/react";

export default function About() {
  return (
   <section id="about" className="py-24 scroll-mt-32 bg-zinc-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            {/* Heading */}
            <h2 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-10 leading-none">
              I BUILD <br />
              <span className="text-accent">MODERN</span> & <br />
              SCALABLE WEB APPS.
            </h2>

            {/* Description */}
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">

              <p>
                I'm Faijan Anwar,
              </p>
              <p>
               I’m a passionate Full Stack Web Developer focused on building modern, responsive, and scalable web applications. 
               I enjoy turning ideas into real digital products that provide smooth and engaging user experiences
              </p>
              <p>
                I work with technologies like React, JavaScript, Tailwind CSS, Node.js, and modern web tools
                to develop complete web solutions from frontend interfaces to backend functionality.
              </p>
              <p>
                I believe in writing clean and maintainable code while continuously learning new technologies to
                improve my development skills and build better web experiences.
              </p>

            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mt-10">
              {["React", "JavaScript", "Tailwind", "HTML", "CSS", "Java"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-full text-sm font-medium hover:bg-accent hover:text-white transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-8">

              <div>
                <p className="text-4xl font-display font-bold text-white mb-2">
                  5+
                </p>
                <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest">
                  Projects Built
                </p>
              </div>

              <div>
                <p className="text-4xl font-display font-bold text-white mb-2">
                  4+
                </p>
                <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest">
                  Technologies
                </p>
              </div>

            </div>

          </motion.div>

          {/* Right Image */}
          <div className="relative">

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="aspect-[4/5] rounded-3xl overflow-hidden"
            >

              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800"
                alt="Developer workspace"
                className="w-full h-full object-cover opacity-70"
                referrerPolicy="no-referrer"
              />

            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />

          </div>

        </div>
      </div>
    </section>
  );
};
