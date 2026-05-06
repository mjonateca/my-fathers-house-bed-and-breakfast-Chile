type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, body, align = "left", tone = "dark" }: SectionHeadingProps) {
  const titleColor = tone === "light" ? "text-cream" : "text-garden";
  const bodyColor = tone === "light" ? "text-cream/76" : "text-charcoal/72";
  const eyebrowColor = tone === "light" ? "text-sand" : "text-terracotta";

  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.24em] ${eyebrowColor}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`font-serif text-4xl leading-tight md:text-6xl ${titleColor}`}>{title}</h2>
      {body ? <p className={`mt-5 text-lg leading-8 ${bodyColor}`}>{body}</p> : null}
    </div>
  );
}
