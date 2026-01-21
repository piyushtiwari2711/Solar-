import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-secondary hover:bg-green-600 text-white shadow-sm focus:ring-green-500 rounded-md",
    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-indigo-500 rounded-md",
    accent: "bg-accent hover:bg-yellow-600 text-white shadow-sm focus:ring-yellow-500 rounded-md",
    outline: "border-2 border-white text-white hover:bg-white/10 rounded-md",
    ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
