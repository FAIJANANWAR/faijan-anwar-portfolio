import { Instagram, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-zinc-900 text-white border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>
            <a href="#" className="text-2xl font-display font-extrabold tracking-tighter">
              FAIJAN <span className="text-accent">ANWAR</span>
            </a>
            <p className="text-zinc-500 mt-2 text-sm">
              © {new Date().getFullYear()} Faijan Anwar. All rights reserved.
            </p>
          </div>

          <div className="flex gap-6">

            <a 
              href="https://twitter.com/@FAIJANANWAR"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
            >
              <Twitter size={20} />
            </a>

            <a 
              href="https://www.instagram.com/anwar_faiz_/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
            >
              <Instagram size={20} />
            </a>

            <a 
              href="https://www.linkedin.com/in/faijan-anwar-20654b243/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
            >
              <Linkedin size={20} />
            </a>

            <a 
              href="https://github.com/FAIJANANWAR"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
            >
              <Github size={20} />
            </a>

          </div>

          <div className="text-sm font-bold uppercase tracking-widest text-zinc-500">
          </div>

        </div>
      </div>
    </footer>
  );
}