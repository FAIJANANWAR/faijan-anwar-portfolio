import { Star } from "lucide-react";

export default function Marquee() {
  const items = ["Website Design", "Dashboard", "Wireframe", "User Research"];
  
  return (
    <div className="bg-black py-6 overflow-hidden flex whitespace-nowrap">
      <div className="animate-marquee flex items-center">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center">
            {items.map((item) => (
              <div key={item} className="flex items-center mx-8">
                <span className="text-white text-2xl font-display font-bold uppercase tracking-widest">{item}</span>
                <Star className="text-accent ml-8" size={24} fill="currentColor" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
