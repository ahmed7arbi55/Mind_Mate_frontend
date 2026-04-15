import React from 'react';
import './Hero.css';

const Hero = ({ onNavigate }) => {
  return (
    <div className="hero-section fade-in">
      <h1 className="hero-title">Welcome to <span className="highlight">Mind Mate</span></h1>
      <p className="hero-subtitle">Your personal companion for emotional wellness and mood tracking.</p>
      
      <div className="hero-actions">
        <button className="primary-btn" onClick={onNavigate}>
          Log Today's Mood
        </button>
      </div>
    </div>
  );
};

export default Hero;
