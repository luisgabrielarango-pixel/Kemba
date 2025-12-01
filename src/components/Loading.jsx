import React from 'react';
import './Loading.css';

const Loading = ({ 
  size = 'medium', 
  color = 'primary', 
  text = '', 
  fullscreen = false 
}) => {
  const sizeClass = `loading--${size}`;
  const colorClass = `loading--${color}`;
  
  const LoadingSpinner = () => (
    <div className={`loading ${sizeClass} ${colorClass}`}>
      <div className="loading__spinner">
        <div className="loading__circle"></div>
        <div className="loading__circle"></div>
        <div className="loading__circle"></div>
      </div>
      {text && <div className="loading__text">{text}</div>}
    </div>
  );
  
  if (fullscreen) {
    return (
      <div className="loading-fullscreen">
        <LoadingSpinner />
      </div>
    );
  }
  
  return <LoadingSpinner />;
};

export default Loading;
