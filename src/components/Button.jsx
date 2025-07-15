import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium', 
  className = '',
  ...props 
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-saudi-green to-vision-blue text-white hover:shadow-lg focus:ring-saudi-green',
    secondary: 'bg-white text-saudi-green border-2 border-saudi-green hover:bg-saudi-green hover:text-white focus:ring-saudi-green',
    outline: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-saudi-green focus:ring-white'
  };
  
  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;