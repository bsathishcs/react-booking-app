import React, { useState } from 'react';
import './App.css';
import TourComponents from './ToursInventory';

const App = () => {
  const [activeTab, setActiveTab] = useState('Inventory');

  const menuItems = [
    { name: 'Dashboard', icon: '📊' },
    { name: 'Bookings', icon: '🎟️' },
    { name: 'Inventory', icon: '📦' },
    { name: 'Reports', icon: '📈' },
    { name: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">🏠</div>
        <nav className="menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${activeTab === item.name ? 'active' : ''}`}
              onClick={() => setActiveTab(item.name)}
            >
              <span className="icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="menu-item">⚙️ Settings</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-nav">
          {/* <h2>Tour Management ({activeTab})</h2> */}
          <div className="user-profile">
            <span className="search-icon">🔍</span>
            <span className="notif">🔔</span>
            <div className="avatar">JD</div>
          </div>
        </header>

        <section className="content-card">
          {activeTab === 'Dashboard' && <TourComponents />}
        </section>
      </main>
    </div>
  );
};

export default App;