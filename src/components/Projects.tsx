import { motion } from "motion/react";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Application",
    category: "Mobile App",
    image: "https://img.magnific.com/free-vector/app-development-banner_33099-1720.jpg",
    color: "bg-emerald-500",
  },
  {
    title: "Dashboard",
    category: "Web Platform",
    image:"https://img.magnific.com/free-vector/dashboard-user-panel-template_52683-29382.jpg",
    color: "bg-indigo-500",
  },
  {
    title: "Weather",
    category: "News & Weather",
    image: "https://img.magnific.com/free-vector/realistic-weather-widget_1284-4092.jpg",
    color: "bg-amber-500",
  },
  {
    title: "E-commerce",
    category: "Web Design",
    image: "https://img.magnific.com/free-vector/e-commerce-flat-concept_1284-22119.jpg",
    color: "bg-rose-500",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-accent font-bold uppercase tracking-[0.2em] text-sm">Portfolio</span>
            <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tighter mt-4">
              SELECTED WORKS
            </h2>
          </div>
          <a href="#" className="font-bold border-b-2 border-accent pb-1 hover:text-accent transition-all">
            View All Projects
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-zinc-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-zinc-900 scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <ArrowUpRight size={32} />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-bold text-accent uppercase tracking-widest mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-3xl font-display font-bold">{project.title}</h3>
                </div>
                <button className="p-3 rounded-full border border-zinc-200 hover:bg-zinc-900 hover:text-white transition-all">
                  <ExternalLink size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
