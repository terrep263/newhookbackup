import React from 'react';
import { Link } from 'react-router-dom';

export default function BottomCTA() {
  return (
    <div className="mt-8 md:sticky md:bottom-4">
      <div className="panel p-4 flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1">
          <p className="font-medium">Ready to discover your DNA?</p>
          <p className="text-sm text-[var(--muted)]">Take the full 32‑question assessment for a complete profile.</p>
        </div>
        <div className="flex gap-2">
          <Link className="btn-base bg-[var(--brand)] text-white h-[44px] px-4 rounded-xl" to="/preview">Take the Assessment</Link>
          <Link className="btn-base bg-[var(--panel-2)] h-[44px] px-4 rounded-xl" to="/learn">Visit Education Hub</Link>
        </div>
      </div>
    </div>
  );
}