import React from 'react';
import { useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
  const location = useLocation();
  const isExcludedView = location.pathname === '/' || location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/dashboard' || location.pathname === '/admin-dashboard' || location.pathname === '/admin-guide';

  return (
    <div className={isExcludedView ? "" : "layout-container"}>
      {!isExcludedView && (
        <header className="navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/Logo_2.png" alt="Mind Mate Icon" style={{ width: '45px', height: '34px', objectFit: 'cover', objectPosition: 'top center', mixBlendMode: 'multiply' }} />
            <h1 className="logo" style={{ backgroundImage: 'linear-gradient(to right, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>Mind Mate</h1>
          </div>
          <div id="navbar-right" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}></div>
        </header>
      )}
      <main className={isExcludedView ? "" : "content"}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
