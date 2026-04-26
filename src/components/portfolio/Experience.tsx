import { Briefcase, Award, Code } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  {
    icon: Briefcase,
    role: "MERN Stack Intern",
    org: "Biztron Soft Tech",
    period: "Internship",
    desc: "Worked on full-stack development across the MERN stack — building real-world features, RESTful APIs, and responsive UIs as part of production-grade applications.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    icon: Award,
    role: "Agent Blazer Champion",
    org: "Salesforce",
    period: "Internship Program",
    desc: "Gained exposure to the Salesforce ecosystem, automation, and practical CRM applications through hands-on Trailhead modules and challenges.",
    tags: ["Salesforce", "CRM", "Automation"],
  },
  {
    icon: Code,
    role: "Academic Projects",
    org: "Self-driven",
    period: "Ongoing",
    desc: "Built multiple end-to-end projects spanning EdTech, ML, and full-stack systems — translating coursework into shippable, user-facing products.",
    tags: ["Full-Stack", "ML", "JDBC"],
  },
];

export const Experience = () => (
  <section id="experience" className="py-24 relative">
    <div className="container">
      <SectionHeading eyebrow="Experience" title="Where I've" highlight="grown" />

      <div className="max-w-4xl mx-auto relative">
        <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

        <div className="space-y-10">
          {items.map((it, i) => {
            const left = i % 2 === 0;
            return (
              <div key={it.role} className={`relative md:grid md:grid-cols-2 md:gap-10 items-center`}>
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 top-8 md:top-1/2 w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow z-10">
                  <it.icon size={20} className="text-primary-foreground" />
                </div>

                <div className={`pl-20 md:pl-0 ${left ? "md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                  <div className="glass rounded-3xl p-6 hover:shadow-elegant hover:-translate-y-1 transition-all">
                    <p className="font-mono text-xs text-primary mb-1">{it.period}</p>
                    <h3 className="font-display text-xl font-bold">{it.role}</h3>
                    <p className="text-accent text-sm font-medium mb-3">@ {it.org}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{it.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {it.tags.map((t) => (
                        <span key={t} className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-secondary">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
