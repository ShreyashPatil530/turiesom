import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-6 py-2 rounded-full font-semibold transition-all transform hover:-translate-y-1";
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-lg",
    outline: "border-2 border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};