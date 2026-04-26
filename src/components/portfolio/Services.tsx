import { Layers, Server, Database, Brain, Plug } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  { icon: Layers, title: "Full-Stack Web Development", desc: "End-to-end MERN applications — from architecture to deployment." },
  { icon: Server, title: "Backend Development", desc: "Robust Node.js & Express APIs designed for scale and reliability." },
  { icon: Database, title: "Database Design", desc: "Modeling and integrating MongoDB and MySQL for clean data flow." },
  { icon: Brain, title: "ML Model Development", desc: "Building basic ML models for speech and classification tasks." },
  { icon: Plug, title: "REST API Development", desc: "Well-documented, secure REST endpoints ready for any client." },
];

export const Services = () => (
  <section id="services" className="py-24 relative">
    <div className="container">
      <SectionHeading eyebrow="Services" title="What I" highlight="offer" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <div
            key={s.title}
            className={`group glass rounded-3xl p-7 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500 ${i === 4 ? "lg:col-start-2" : ""}`}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:rotate-6 transition-transform">
              <s.icon size={24} className="text-primary-foreground" />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <span className="font-mono text-xs text-primary group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
