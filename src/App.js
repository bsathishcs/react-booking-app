import React, { useState } from 'react';
import './App.css';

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
          <h2>Tour Management ({activeTab})</h2>
          <div className="user-profile">
            <span className="search-icon">🔍</span>
            <span className="notif">🔔</span>
            <div className="avatar">JD</div>
          </div>
        </header>

        <section className="content-card">
          <div className="card-header">
            <h3>{activeTab}</h3>
            <div className="header-actions">
               <button className="btn-small">↩</button>
               <button className="btn-primary">{activeTab}</button>
            </div>
          </div>

          {/* CRUD Tabs */}
          <div className="tab-navigation">
            <span className="tab active">Create/Read</span>
            <span className="tab">Update</span>
            <span className="tab">Delete</span>
          </div>

          {/* Form Content - Example for Inventory */}
          <div className="form-container">
            <div className="form-row">
              <div className="form-group">
                <label>Destination</label>
                <input type="text" placeholder="Enter Destination" />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input type="number" placeholder="Price" />
              </div>
            </div>

            <div className="form-group">
               <label>Duration</label>
               <div className="duration-row">
                  <select><option>Days</option></select>
                  <select><option>Days</option></select>
                  <select><option>Hours</option></select>
               </div>
            </div>
            
            <button className="preview-btn">Preview</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;