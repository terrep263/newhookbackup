import React from 'react';
import { Link } from 'react-router-dom';

// Button Components
export const DNAButton = ({ 
  variant = 'primary', 
  size = 'default', 
  children, 
  className = '', 
  href,
  to,
  onClick,
  ...props 
}) => {
  const baseClasses = 'dna-btn';
  const variantClasses = {
    primary: 'dna-btn-primary',
    secondary: 'dna-btn-secondary',
    gradient: 'dna-btn-gradient'
  };
  const sizeClasses = {
    small: 'dna-btn-small',
    default: ''
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  
  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

// Button Group Component
export const DNAButtonGroup = ({ children, className = '' }) => {
  return (
    <div className={`dna-btn-group ${className}`}>
      {children}
    </div>
  );
};

// Card Components
export const DNACard = ({ 
  variant = 'default', 
  children, 
  className = '',
  hover = true,
  ...props 
}) => {
  const baseClasses = 'dna-card';
  const variantClasses = {
    default: '',
    glass: 'dna-card-glass',
    gradient: 'dna-card-gradient',
    pricing: 'dna-pricing-card'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${hover ? 'hover:transform hover:-translate-y-1' : ''} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export const DNACardTitle = ({ children, className = '' }) => {
  return (
    <h3 className={`dna-card-title ${className}`}>
      {children}
    </h3>
  );
};

export const DNACardText = ({ children, className = '' }) => {
  return (
    <p className={`dna-card-text ${className}`}>
      {children}
    </p>
  );
};

// Typography Components
export const DNAHeroTitle = ({ children, className = '' }) => {
  return (
    <h1 className={`dna-hero-title ${className}`}>
      {children}
    </h1>
  );
};

export const DNASectionTitle = ({ children, className = '' }) => {
  return (
    <h2 className={`dna-section-title ${className}`}>
      {children}
    </h2>
  );
};

export const DNASectionSubtitle = ({ children, className = '' }) => {
  return (
    <p className={`dna-section-subtitle ${className}`}>
      {children}
    </p>
  );
};

export const DNAHeroSubtitle = ({ children, className = '' }) => {
  return (
    <p className={`dna-hero-subtitle ${className}`}>
      {children}
    </p>
  );
};

export const DNABodyText = ({ children, className = '' }) => {
  return (
    <p className={`dna-body-text ${className}`}>
      {children}
    </p>
  );
};

// Layout Components
export const DNAContainer = ({ children, className = '' }) => {
  return (
    <div className={`dna-container ${className}`}>
      {children}
    </div>
  );
};

export const DNASection = ({ 
  variant = 'default', 
  children, 
  className = '',
  id,
  ...props 
}) => {
  const baseClasses = 'dna-section';
  const variantClasses = {
    default: '',
    light: 'dna-section-light',
    gradient: 'dna-section-gradient'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;
  
  return (
    <section className={classes} id={id} {...props}>
      <DNAContainer>
        {children}
      </DNAContainer>
    </section>
  );
};

// Grid Components
export const DNAGrid = ({ 
  variant = 'cards', 
  cols,
  children, 
  className = '',
  ...props 
}) => {
  const variantClasses = {
    cards: 'dna-grid-cards',
    two: 'dna-grid-2',
    pricing: 'dna-grid-pricing'
  };
  
  // Handle cols prop for dynamic grid columns
  const colsClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };
  
  const gridClass = cols ? `grid gap-6 ${colsClasses[cols]}` : variantClasses[variant];
  const classes = `${gridClass} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

// Navigation Components
export const DNANav = ({ children, className = '' }) => {
  return (
    <nav className={`dna-nav ${className}`}>
      <DNAContainer>
        <div className="dna-nav-container">
          {children}
        </div>
      </DNAContainer>
    </nav>
  );
};

export const DNALogo = ({ children, to = '/', className = '' }) => {
  return (
    <Link to={to} className={`dna-logo ${className}`}>
      {children}
    </Link>
  );
};

export const DNANavLinks = ({ links = [], className = '' }) => {
  return (
    <ul className={`dna-nav-links ${className}`}>
      {links.map((link, index) => (
        <li key={index}>
          {link.to ? (
            <Link to={link.to}>{link.label}</Link>
          ) : (
            <a href={link.href}>{link.label}</a>
          )}
        </li>
      ))}
    </ul>
  );
};

// Hero Components
export const DNAHero = ({ children, className = '' }) => {
  return (
    <section className={`dna-hero ${className}`}>
      <DNAContainer>
        <div className="dna-hero-container">
          {children}
        </div>
      </DNAContainer>
    </section>
  );
};

export const DNAHeroContent = ({ children, className = '' }) => {
  return (
    <div className={`${className}`}>
      {children}
    </div>
  );
};

export const DNAHeroVisual = ({ children, className = '' }) => {
  return (
    <div className={`dna-visual ${className}`}>
      {children}
    </div>
  );
};

// DNA Visual Component
export const DNAVisualCircle = ({ className = '' }) => {
  return (
    <div className={`dna-visual-circle ${className}`}>
      <div className="dna-strands">
        <div className="dna-strand"></div>
        <div className="dna-strand"></div>
        <div className="dna-strand"></div>
        <div className="dna-strand"></div>
      </div>
    </div>
  );
};

// Pricing Components
export const DNAPricingCard = ({ 
  title, 
  price, 
  description, 
  buttonText, 
  buttonLink,
  className = '' 
}) => {
  return (
    <DNACard variant="pricing" className={className}>
      <h3 className="dna-pricing-title">{title}</h3>
      <div className="dna-price">{price}</div>
      <p className="dna-pricing-text">{description}</p>
      <DNAButton variant="primary" to={buttonLink}>
        {buttonText}
      </DNAButton>
    </DNACard>
  );
};

// Testimonial Component
export const DNATestimonial = ({ quote, author, className = '' }) => {
  return (
    <div className={`dna-testimonial ${className}`}>
      <p className="dna-testimonial-quote">"{quote}"</p>
      <p className="dna-testimonial-author">— {author}</p>
    </div>
  );
};

// Sticky Footer Component
export const DNAStickyFooter = ({ 
  text, 
  buttons, 
  className = '' 
}) => {
  return (
    <div className={`dna-sticky-footer ${className}`}>
      <DNAContainer>
        <div className="dna-sticky-footer-content">
          <div className="dna-sticky-footer-text">{text}</div>
          <div className="dna-sticky-footer-buttons">
            {buttons.map((button, index) => (
              <DNAButton 
                key={index}
                variant={button.variant}
                size="small"
                to={button.to}
                href={button.href}
              >
                {button.text}
              </DNAButton>
            ))}
          </div>
        </div>
      </DNAContainer>
    </div>
  );
};

// Utility Components
export const DNATextGradient = ({ children, className = '' }) => {
  return (
    <span className={`dna-text-gradient ${className}`}>
      {children}
    </span>
  );
};

// Feature/Strand Preview Component
export const DNAStrandItem = ({ title, description, className = '' }) => {
  return (
    <DNACard variant="gradient" className={`text-center ${className}`}>
      <h4 className="font-semibold mb-2 text-dna-dark">{title}</h4>
      <p className="text-sm text-dna-gray">{description}</p>
    </DNACard>
  );
};

// Export all components as default
const DatingDNAComponents = {
  DNAButton,
  DNAButtonGroup,
  DNACard,
  DNACardTitle,
  DNACardText,
  DNAHeroTitle,
  DNASectionTitle,
  DNASectionSubtitle,
  DNAHeroSubtitle,
  DNABodyText,
  DNAContainer,
  DNASection,
  DNAGrid,
  DNANav,
  DNALogo,
  DNANavLinks,
  DNAHero,
  DNAHeroContent,
  DNAHeroVisual,
  DNAVisualCircle,
  DNAPricingCard,
  DNATestimonial,
  DNAStickyFooter,
  DNATextGradient,
  DNAStrandItem
};

export default DatingDNAComponents;