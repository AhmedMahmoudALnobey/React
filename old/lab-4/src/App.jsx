import React from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import FeaturedMovie from './components/FeaturedMovie';
import Parties from './components/Parties';
import ContinueWatching from './components/ContinueWatching';
import './App.css';

export default function App() {
  return (
    <div className="app-root">
      <Sidebar />
      <main className="main-content">
        <TopBar />
        <div className="content-sections">
          <FeaturedMovie />
          <Parties />
          <ContinueWatching />
        </div>
      </main>
    </div>
  );
}
