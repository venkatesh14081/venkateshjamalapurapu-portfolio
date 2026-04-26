import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export const Education = () => (
  <section id="education" className="py-24 relative">
    <div className="container">
      <SectionHeading eyebrow="Education" title="Academic" highlight="journey" />

      <div className="max-w-3xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

        <div className="relative pl-20">
          <div className="absolute left-0 top-2 w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow animate-pulse-glow">
            <GraduationCap size={22} className="text-primary-foreground" />
          </div>

          <div className="glass rounded-3xl p-8 hover:shadow-elegant transition-all">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <p className="font-mono text-xs text-primary mb-1">2022 — 2026</p>
                <h3 className="font-display text-2xl font-bold">B.Tech in Computer Science & Engineering</h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium glass border-primary/40 text-primary">
                Pursuing
              </span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-5">
              <span className="flex items-center gap-1.5"><MapPin size={14} /> Lakireddy Bali Reddy College of Engineering</span>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> 4-year program</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Studying core computer science fundamentals — data structures, algorithms,
              databases, operating systems — alongside hands-on projects in web development
              and machine learning.
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {["DSA", "DBMS", "Web Tech", "OS", "ML", "Software Engg"].map((c) => (
                <span key={c} className="px-3 py-1 rounded-full text-xs font-mono bg-secondary text-secondary-foreground">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
