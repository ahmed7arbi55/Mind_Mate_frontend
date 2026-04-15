import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, style }) => {
  return (
    <button 
      className={`btn btn-${variant}`} 
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};

export default Button;
