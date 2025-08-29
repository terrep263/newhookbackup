import React from "react";

export interface CardProps {
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  elevated?: boolean;
  children?: React.ReactNode;
}

export default function Card({ title, subtitle, footer, elevated, children }: CardProps) {
  const id = title ? `card-${title.replace(/\s+/g, "-").toLowerCase()}` : undefined;
  return (
    <section className={`panel p-6 md:p-8 ${elevated ? "shadow-[var(--shadow-lg)]" : ""}`} aria-labelledby={id}>
      {title ? <h2 id={id} className="text-xl font-semibold mb-1">{title}</h2> : null}
      {subtitle ? <p className="text-[var(--muted)] mb-4">{subtitle}</p> : null}
      <div>{children}</div>
      {footer ? <div className="mt-6">{footer}</div> : null}
    </section>
  );
}


