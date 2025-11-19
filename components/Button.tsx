import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  active = false,
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg transition-all duration-200 font-amiri focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#D4AF37]";
  
  const variants = {
    primary: "bg-[#064E3B] text-[#FDFBF7] hover:bg-[#065F46] shadow-md",
    secondary: "bg-[#D4AF37] text-[#064E3B] hover:bg-[#B5952F] shadow-md",
    outline: "border-2 border-[#064E3B] text-[#064E3B] hover:bg-[#064E3B] hover:text-white",
    ghost: "text-[#064E3B] hover:bg-[#064E3B]/10",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg font-bold",
  };

  const activeStyle = active ? "ring-2 ring-[#D4AF37] bg-[#065F46] text-white shadow-inner" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${activeStyle} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  );
};