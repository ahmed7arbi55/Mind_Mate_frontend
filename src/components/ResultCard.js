import React from 'react';
import './ResultCard.css';
import Button from './Button';

const ResultCard = ({ mood, onReset }) => {
  return (
    <div className="result-card fade-in" style={{ '--result-color': mood.color }}>
      <div className="result-header">
        <span className="result-icon">{mood.icon}</span>
        <h2>You are feeling {mood.label}</h2>
      </div>
      <p className="result-message">
        {getMessageForMood(mood.id)}
      </p>
      <div className="result-actions">
        <Button onClick={onReset} style={{ backgroundColor: mood.color, minWidth: '150px' }}>
          Log another mood
        </Button>
      </div>
    </div>
  );
};

const getMessageForMood = (moodId) => {
  switch (moodId) {
    case 'happy':
      return "That's wonderful! Keep riding that wave of positivity. What made you feel this way today?";
    case 'calm':
      return "Peace is a beautiful thing. Take a deep breath and enjoy this moment of serenity.";
    case 'sad':
      return "It's okay to feel down sometimes. Remember to be gentle with yourself. Is there a small act of self-care you can do?";
    case 'angry':
      return "Your feelings are valid. Take a moment to step back and take a deep breath before reacting.";
    default:
      return "Thank you for sharing your mood today.";
  }
};

export default ResultCard;
