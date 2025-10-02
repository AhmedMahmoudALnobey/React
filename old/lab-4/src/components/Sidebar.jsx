// src/components/Sidebar.jsx
import React from 'react';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">Adze.<span>DESIGN</span></div>
      <nav>
        <ul>
          <li className="active">Browse</li>
          <li>Watchlist</li>
          <li>Coming Soon</li>
        </ul>
      </nav>
      <div className="following">
        <h4>Following</h4>
        {/* Add static or dynamic user list here */}
        <ul>
          <li>Irakli.T</li>
          <li>Anna.S</li>
          <li>Vika.J</li>
          <li>Alesanda.B</li>
          <li>Anna.S</li>
          <li>Dadd.H</li>
        </ul>
      </div>
      <button className="logout">Log Out</button>
    </aside>
  );
}
