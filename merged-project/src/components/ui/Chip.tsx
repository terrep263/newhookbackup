import React from "react";

type Tone = 'neutral'|'positive'|'warn'|'danger'|'brand';

const toneMap: Record<Tone, string> = {
  neutral: 'bg-[var(--chip)] text-[var(--chip-text)]',
  positive: 'bg-[var(--accent)]/15 text-[var(--text)]',
  warn: 'bg-[var(--warn)]/20 text-[var(--text)]',
  danger: 'bg-[var(--danger)]/20 text-[var(--text)]',
  brand: 'bg-[var(--brand)]/20 text-[var(--text)]',
};

export interface ChipProps {
  label: string;
  tone?: Tone;
  iconLeft?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export default function Chip({ label, tone='neutral', iconLeft, dismissible, onDismiss }: ChipProps){
  return (
    <span className={`chip ${toneMap[tone]}`} aria-label={label}>
      {iconLeft ? <span aria-hidden className="inline-flex">{iconLeft}</span> : null}
      {label}
      {dismissible ? (
        <button type="button" className="ml-1 btn-base h-6 px-2 text-xs" aria-label={`Dismiss ${label}`} onClick={onDismiss}>×</button>
      ) : null}
    </span>
  );
}


