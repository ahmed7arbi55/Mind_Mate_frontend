import React from 'react';
import './MoodSelector.css';

const moods = [
  { id: 'happy', label: 'Happy', color: 'var(--color-mood-happy)', icon: '☀️' },
  { id: 'calm', label: 'Calm', color: 'var(--color-mood-calm)', icon: '🌊' },
  { id: 'sad', label: 'Sad', color: 'var(--color-mood-sad)', icon: '🌧️' },
  { id: 'angry', label: 'Angry', color: 'var(--color-mood-angry)', icon: '🔥' }
];

const MoodSelector = ({ onSelect }) => {
  return (
    <div className="mood-container">
      {moods.map(mood => (
        <button
          key={mood.id}
          className="mood-card fade-in"
          style={{ '--mood-color': mood.color }}
          onClick={() => onSelect(mood)}
        >
          <span className="mood-icon">{mood.icon}</span>
          <span className="mood-label">{mood.label}</span>
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
