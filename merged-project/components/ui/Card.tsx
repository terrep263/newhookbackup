import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'interactive';
  interactive?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  title, 
  children, 
  footer, 
  className = '', 
  variant = 'default',
  interactive = false 
}) => {
  const baseClasses = 'bg-white rounded-lg border border-gray-200 shadow-sm';
  const variantClasses = {
    default: '',
    elevated: 'shadow-lg',
    interactive: 'hover:shadow-md transition-shadow cursor-pointer'
  };
  
  const interactiveClasses = interactive ? 'hover:shadow-md transition-shadow cursor-pointer' : '';
  const classes = `${baseClasses} ${variantClasses[variant]} ${interactiveClasses} ${className}`;

  return (
    <div className={classes}>
      <div className="p-6">
        {title && (
          <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
        )}
        <div className="text-gray-600">
          {children}
        </div>
        {footer && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;