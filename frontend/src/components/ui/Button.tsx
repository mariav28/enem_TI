import React, { type ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'nav';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center font-label-bold text-label-bold rounded-[32px] px-6 py-4 transition-all duration-300 active:scale-95';
  
  const variantClasses = {
    primary: 'bg-primary text-on-primary hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20',
    secondary: 'bg-secondary text-on-secondary hover:bg-secondary/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-secondary/20',
    nav: 'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80 hover:shadow-md'
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
