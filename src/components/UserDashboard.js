import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import ApiService from '../services/ApiService';
import MoodSelector from './MoodSelector';
import ResultCard from './ResultCard';
import './UserDashboard.css';

const UserDashboard = () => {
  const [currentStep, setCurrentStep] = useState('moodSelection');
  const [selectedMood, setSelectedMood] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isRelaxMode, setIsRelaxMode] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const videoRef = useRef(null);

  // الكود ده مهم جداً عشان يخلي خلفية الموقع شفافة والفيديو يظهر
  const [navbarRight, setNavbarRight] = useState(null);

  useEffect(() => {
    setNavbarRight(document.getElementById('navbar-right'));
    const layout = document.querySelector('.layout-container');
    let originalBg = '';
    
    if (layout) {
      originalBg = layout.style.backgroundColor;
      layout.style.backgroundColor = 'transparent';
    }
    
    return () => {
      if (layout) layout.style.backgroundColor = originalBg;
    };
  }, []);

  const handleMoodSelect = async (mood) => {
    setSelectedMood(mood);
    setCurrentStep('result');
    try {
      const moodStatusMap = {
        'happy': 1.0,
        'calm': 0.5,
        'sad': -0.5,
        'angry': -1.0
      };

      const statusValue = moodStatusMap[mood.id] || 0.0;
      const departmentId = localStorage.getItem('departmentId') || 1;

      await ApiService.addEmotion({ DepartmentId: parseInt(departmentId), Status: statusValue });
    } catch (err) {
      console.error('Failed to save mood', err);
    }
  };

  const handleReset = () => {
    setSelectedMood(null);
    setCurrentStep('moodSelection');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  const handleStart = async () => {
    try {
      const departmentId = localStorage.getItem('departmentId') || 1;
      // Make authenticated POST request to /api/EmotionRecords
      // The JWT token is already handled by the ApiService interceptor
      await ApiService.addEmotion({ DepartmentId: parseInt(departmentId), Status: 0 });
      
      // Request successful (200 OK) -> show loading spinner for AI camera detection
      closeWelcomeModal();
      setIsRelaxMode(false);
      setIsAnalyzing(true);
      
      // Simulate the 10-second camera detection period before continuing the flow
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 10000);

    } catch (err) {
      console.error('Failed to initialize session emotion', err);
      // Fallback if API fails, so the user can still test the UI flow
      alert("API request failed, but we will simulate the AI analysis anyway for testing.");
      closeWelcomeModal();
      setIsRelaxMode(false);
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 10000);
    }
  };

  const handleNo = () => {
    setIsRelaxMode(true);
    closeWelcomeModal();
  };

  const closeWelcomeModal = () => {
    setShowWelcome(false);
  };

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="video-background"
      >
        {/* بدل اسم مسار الفيديو لو كان مختلف عندك في مجلد public */}
        <source src="/user-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="dashboard-wrapper">
        {isAnalyzing && (
          <div className="welcome-modal-overlay">
            <div className="welcome-modal" style={{ textAlign: 'center', padding: '40px' }}>
              <div className="spinner" style={{ margin: '0 auto 20px', width: '60px', height: '60px', border: '6px solid var(--color-border)', borderTop: '6px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
              <style>{`
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              `}</style>
              <h3>Analyzing your emotions, please look at the camera...</h3>
            </div>
          </div>
        )}

        {showWelcome && !isAnalyzing && (
          <div className="welcome-modal-overlay">
            <div className="welcome-modal">
              <h2>Welcome to Mind Mate</h2>
              <p>Would you like to start your current session and record a positive entry?</p>
              <div className="welcome-buttons">
                <button onClick={handleStart} className="btn-start">Start</button>
                <button onClick={handleNo} className="btn-no">No</button>
              </div>
            </div>
          </div>
        )}

        {!showWelcome && isRelaxMode && (
          <div className="relax-message-container">
            <div className="typewriter-wrapper">
              <h1 className="relax-message-hidden">Mind Mate: Where wellbeing meets productivity.</h1>
              <h1 className="relax-message-typing">Mind Mate: Where wellbeing meets productivity.</h1>
            </div>
          </div>
        )}

        {!showWelcome && !isRelaxMode && !isAnalyzing && (
          <div className="absolute top-4 right-4 flex items-center gap-4 z-50">
            <div className="static-header-message" style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'var(--color-card-bg)', padding: '8px 16px', borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginRight: '10px' }}>
              <span className="header-notification-text">Would you like to start your current session and record a positive entry?</span>
              <button onClick={handleStart} className="btn-start-small">Start</button>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 24px', fontSize: '15px' }}>Logout</button>
          </div>
        )}

        {!showWelcome && !isRelaxMode && (
          <div className="dashboard-content fade-in">
            {currentStep === 'moodSelection' && (
              <div className="app-header">
                <h2 className="app-title">How are you feeling today?</h2>
                <p className="app-subtitle">Select the emotion that best matches your current state.</p>
                <MoodSelector onSelect={handleMoodSelect} />
              </div>
            )}

            {currentStep === 'result' && selectedMood && (
              <ResultCard mood={selectedMood} onReset={handleReset} />
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default UserDashboard;
