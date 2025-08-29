import React from 'react';
import PageContainer from './PageContainer';

interface BrandHeaderProps {
  title: string;
  subtitle?: string;
}

export default function BrandHeader({ title, subtitle }: BrandHeaderProps) {
  return (
    <header className="relative w-full overflow-hidden border-b border-[var(--border)] mb-6">
      <div className="absolute inset-0">
        <img src="/header.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" aria-hidden />
      </div>
      <PageContainer>
        <div className="relative py-10 md:py-14">
          <h1 className="text-display text-white mb-2">{title}</h1>
          {subtitle && <p className="text-white/80 max-w-2xl">{subtitle}</p>}
        </div>
      </PageContainer>
    </header>
  );
}