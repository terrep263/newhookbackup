import React from 'react';

interface ChipProps {
  label: string;
  variant?: 'default' | 'primary' | 'secondary';
  size?: 'small' | 'medium';
  className?: string;
  onClick?: () => void;
}

const Chip: React.FC<ChipProps> = ({ 
  label, 
  variant = 'default', 
  size = 'medium',
  className = '',
  onClick 
}) => {
  const baseClasses = 'inline-flex items-center rounded-full font-medium transition-colors';
  
  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-3 py-1 text-sm'
  };
  
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
    primary: 'bg-purple-100 text-purple-800 hover:bg-purple-200',
    secondary: 'bg-blue-100 text-blue-800 hover:bg-blue-200'
  };
  
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${clickableClasses} ${className}`;

  return (
    <span className={classes} onClick={onClick}>
      {label}
    </span>
  );
};

export default Chip;