// src/components/TopBar.jsx
import React from 'react';
import './TopBar.css';

export default function TopBar() {
  return (
    <header className="topbar">
      <input className="search" placeholder="Search everything" />
      <div className="profile">
        {/* Add profile icon/avatar here */}
        <span role="img" aria-label="profile">👤</span>
      </div>
    </header>
  );
}
