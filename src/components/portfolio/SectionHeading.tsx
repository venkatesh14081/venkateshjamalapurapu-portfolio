interface Props {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export const SectionHeading = ({ eyebrow, title, highlight, subtitle, align = "center" }: Props) => (
  <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} mb-14`}>
    <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">
      <span className="text-accent">//</span> {eyebrow}
    </p>
    <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
      {title} {highlight && <span className="gradient-text">{highlight}</span>}
    </h2>
    {subtitle && <p className="text-muted-foreground mt-4">{subtitle}</p>}
  </div>
);
