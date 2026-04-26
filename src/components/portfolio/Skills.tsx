import { Code2, Globe, Database, Brain, Wrench, Puzzle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const groups = [
  { icon: Code2, title: "Languages", color: "from-blue-500 to-indigo-500", items: ["JavaScript", "Java"] },
  { icon: Globe, title: "Web Development", color: "from-violet-500 to-fuchsia-500", items: ["React", "Node.js", "Express", "HTML", "CSS", "MERN"] },
  { icon: Database, title: "Databases", color: "from-emerald-500 to-teal-500", items: ["MongoDB", "MySQL"] },
  { icon: Brain, title: "Machine Learning", color: "from-pink-500 to-rose-500", items: ["Speech Processing", "Accent Detection"] },
  { icon: Wrench, title: "Tools", color: "from-amber-500 to-orange-500", items: ["Git", "GitHub", "VS Code"] },
  { icon: Puzzle, title: "Other", color: "from-cyan-500 to-blue-500", items: ["Problem Solving", "DSA", "REST APIs"] },
];

export const Skills = () => (
  <section id="skills" className="py-24 relative">
    <div className="container">
      <SectionHeading eyebrow="Skills" title="My toolkit &" highlight="capabilities" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g, i) => (
          <div
            key={g.title}
            className="group glass rounded-3xl p-6 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500 relative overflow-hidden"
          >
            <div className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${g.color} opacity-10 group-hover:opacity-25 blur-2xl transition-opacity`} />
            <div className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${g.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
              <g.icon size={22} className="text-white" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-4">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span key={it} className="px-3 py-1.5 rounded-full text-xs font-mono bg-secondary/70 hover:bg-secondary border border-border hover:border-primary/40 transition-colors">
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
