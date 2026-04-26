import { Code2, Lightbulb, Rocket, Target } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const points = [
  { icon: Code2, title: "Full-Stack Focus", text: "Building end-to-end apps with the MERN stack — from REST APIs to polished UIs." },
  { icon: Lightbulb, title: "Curious Mind", text: "Currently exploring machine learning — speech processing & accent detection." },
  { icon: Rocket, title: "Ship & Iterate", text: "I love turning ideas into real products that solve actual problems." },
  { icon: Target, title: "Career Goal", text: "Excel as a software developer, contributing to impactful, user-centric systems." },
];

export const About = () => (
  <section id="about" className="py-24 relative">
    <div className="container">
      <SectionHeading eyebrow="About me" title="A developer who" highlight="builds with intent" />

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2 glass rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/30 blur-3xl" />
          <p className="font-mono text-xs text-primary mb-3">{'{ profile }'}</p>
          <h3 className="font-display text-2xl font-bold mb-4">Hi, I'm Venkatesh 👋</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I'm a passionate Computer Science student at Lakireddy Bali Reddy College of
            Engineering with a deep love for building things on the web. My focus lies in
            full-stack development, especially the <span className="text-foreground font-semibold">MERN stack</span>.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Beyond the web, I'm exploring machine learning — currently working on a
            speech processing system for accent detection and pronunciation feedback.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-border">
            {[
              { n: "4+", l: "Projects" },
              { n: "2", l: "Internships" },
              { n: "10+", l: "Skills" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p className="font-display text-2xl font-bold gradient-text">{s.n}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
          {points.map((p, i) => (
            <div
              key={p.title}
              className="group glass rounded-2xl p-6 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <p.icon size={22} className="text-primary-foreground" />
              </div>
              <h4 className="font-display font-semibold text-lg mb-2">{p.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
