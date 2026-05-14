import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, ArrowRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Frontend Development",
    description:
      "I build modern and responsive user interfaces using React, JavaScript,Tailwind CSS And all Latest Tachnology.",
    tags: ["React", "JavaScript", "Tailwind", "Responsive UI"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800"
  },
  {
    id: "02",
    title: "Web Application Development",
    description:
      "Development of scalable and high-performance web applications using modern technologies.",
    tags: ["React Apps", "SPA", "Performance", "Modern UI"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800"
  },
  {
    id: "03",
    title: "Responsive Web Design",
    description:
      "Creating websites that work perfectly on desktop, tablet and mobile devices.",
    tags: ["Mobile Friendly", "Cross Browser", "UI Optimization"],
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800"
  },
  {
    id: "04",
    title: "API Integration",
    description:
      "Connecting frontend applications with APIs and backend services to build dynamic web apps.",
    tags: ["REST API", "JSON", "Async Data", "Integration"],
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Services() {
  const [expandedId, setExpandedId] = useState<string | null>("02");

  return (
    <section id="services" className="py-24 bg-[#fcfcfc]">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-zinc-600 font-medium mb-2">
              <div className="w-8 h-[1px] bg-accent" />
              My Expertise
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
              Services <span className="text-accent">I Provide</span>
              <span className="inline-block ml-2">✨</span>
            </h2>
          </div>

          <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
            I build modern, responsive and high-performance web applications
            using React, JavaScript and modern web technologies.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-4">
          {services.map((service) => (
            <div
              key={service.id}
              className={`rounded-[2rem] transition-all duration-500 overflow-hidden ${expandedId === service.id
                ? "bg-black text-white p-10"
                : "bg-zinc-50 hover:bg-zinc-100 p-6 px-10"
                }`}
            >
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() =>
                  setExpandedId(expandedId === service.id ? null : service.id)
                }
              >
                <div className="flex items-center gap-12">
                  <span
                    className={`text-lg font-bold ${expandedId === service.id
                      ? "text-white"
                      : "text-zinc-400"
                      }`}
                  >
                    {service.id}.
                  </span>

                  <h3 className="text-2xl font-display font-bold">
                    {service.title}
                  </h3>
                </div>

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${expandedId === service.id
                    ? "bg-accent text-white rotate-45"
                    : "bg-transparent text-zinc-900"
                    }`}
                >
                  <Plus size={20} />
                </div>
              </div>

              <AnimatePresence>
                {expandedId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="pt-8">

                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-4 py-1.5 bg-zinc-800 text-zinc-400 rounded-full text-[11px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-2xl">
                        {service.description}
                      </p>

                      <div className="aspect-[2/1] rounded-3xl overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Button */}
        <button
          onClick={() =>
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="bg-accent text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-all"
        ></button>
        <ArrowRight size={14} />

      </div>

    </section>
  );
};