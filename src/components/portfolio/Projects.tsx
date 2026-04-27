import { ExternalLink, Mic, GraduationCap, Heart, Bike } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    icon: Mic,
    title: "Accent Detection & Pronunciation Recommender",
    desc: "ML-based system that analyzes speech, detects accents, and suggests pronunciation improvements for learners.",
    tags: ["Python", "ML", "Speech Processing"],
    accent: "from-pink-500 to-rose-500",
    github: "https://github.com/venkatesh14081/AccentDetection",
    demo: "https://accentdetection-nthbpaww8itepck5qgwdn8.streamlit.app/",
  },
  {
    icon: GraduationCap,
    title: "Study Notion — EdTech Platform",
    desc: "A full-featured educational platform for content management, course delivery, and learner engagement.",
    tags: ["MERN", "MongoDB", "JWT"],
    accent: "from-violet-500 to-indigo-500",
    github: "https://github.com/venkatesh14081/study-notion",
    demo: "https://study-notion-ed-tech-final.vercel.app",
  },
  {
    icon: Heart,
    title: "Plan With Love",
    desc: "A polished React-based interactive UI project focused on smooth interactions and clean component design.",
    tags: ["React", "UI/UX"],
    accent: "from-fuchsia-500 to-pink-500",
    github: "https://github.com/venkatesh14081/Love-to-go-to-tour",
    demo: "https://love-to-go-to-tour.vercel.app",
  },
  {
    icon: Bike,
    title: "Bike Management System",
    desc: "Full-stack application to manage bike inventory, rentals and operations using JDBC and MEAN stack workflows.",
    tags: ["Java", "JDBC", "MEAN"],
    accent: "from-blue-500 to-cyan-500",
    github: "https://github.com/venkatesh14081/Bike-Management",
    demo: "https://your-bike-demo.vercel.app",
  },
];

export const Projects = () => (
  <section id="projects" className="py-24 relative">
    <div className="container">
      <SectionHeading eyebrow="Projects" title="Things I've" highlight="built" />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group relative glass rounded-3xl p-7 hover:shadow-elegant hover:-translate-y-2 transition-all duration-500 overflow-hidden"
          >
            <div
              className={`absolute -top-24 -right-24 w-56 h-56 rounded-full bg-gradient-to-br ${p.accent} opacity-10 group-hover:opacity-30 blur-3xl transition-opacity`}
            />

            <div className="flex items-start justify-between mb-5 relative">
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.accent} flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <p.icon size={24} className="text-white" />
              </div>

              <div className="flex gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                {/* GitHub Link */}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <GithubIcon width={16} height={16} />
                  </a>
                )}

                {/* Live Demo Link */}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            <h3 className="font-display font-bold text-xl mb-2 group-hover:gradient-text transition-all">
              {p.title}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              {p.desc}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-secondary border border-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);