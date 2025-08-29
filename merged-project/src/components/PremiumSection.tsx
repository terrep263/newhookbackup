/**
 * PremiumSection Component
 * Generic premium content wrapper that reads premium state from app
 * Shows content to premium users, upgrade CTA to free users
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Button from './ui/Button';
import { hasAccess } from '../features/assess/lib/access';

interface PremiumSectionProps {
  children: React.ReactNode;
  className?: string;
  upgradeText?: string;
  upgradeRoute?: string;
}

export function PremiumSection({
  children,
  className = '',
  upgradeText = 'Upgrade to Premium',
  upgradeRoute = '/pricing'
}: PremiumSectionProps) {
  const navigate = useNavigate();
  const hasPremiumAccess = hasAccess('premium');

  // If user has premium access, render children
  if (hasPremiumAccess) {
    return (
      <div className={className}>
        {children}
      </div>
    );
  }

  // Otherwise, render inline CTA with upgrade button
  return (
    <div className={`inline-flex items-center gap-3 p-4 bg-background-secondary/50 rounded-lg border border-border-primary ${className}`}>
      <div className="flex items-center gap-2 text-text-secondary">
        <Lock className="w-4 h-4" />
        <span className="text-sm">Premium content available</span>
      </div>
      <Button
        variant="primary"
        size="sm"
        onClick={() => navigate(upgradeRoute)}
      >
        {upgradeText}
      </Button>
    </div>
  );
}

export default PremiumSection;