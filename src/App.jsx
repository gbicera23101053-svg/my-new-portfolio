import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';
import GuestPage from './GuestPage'; 
import GameZone from './GameZone'; 
import ContactsPage from './ContactsPage'; 
import MyGame from './MyGame'; 
import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import MemberZone from './MemberZone'; 
import AdminDashboard from './AdminDashboard'; 

const HomePage = ({ isNight, role }) => {
  const themeColor = isNight ? '#FFCC00' : '#FFFFFF';
  const cardStyle = {
    background: 'rgba(0, 17, 68, 0.95)', 
    border: `2px solid ${themeColor}`,
    width: '280px', flex: '0 0 280px', padding: '25px', borderRadius: '15px',
    textAlign: 'center', display: 'flex', flexDirection: 'column',
    justifyContent: 'space-between', minHeight: '220px', transition: '0.3s ease'
  };

  const handleRestriction = (e) => {
    if (!role) {
      e.preventDefault();
      alert("⚠️ Restricted Access: Please Register or Login first!");
    }
  };

  return (
    <main className="content-area">
      <section className="hero">
        <h2>Welcome to my Portfolio</h2>
        <p>BSCS_3F | Explore the Space</p>
      </section>
      <section className="previews" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '25px', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
        <div className="preview-card" style={{ ...cardStyle, opacity: !role ? 0.6 : 1 }}>
          <h4 style={{ color: themeColor }}>👨🏻‍💼ABOUT ME👨🏻‍💼</h4>
          <p style={{ color: themeColor, fontSize: '0.85rem' }}>Owner Personal Profile</p>
          <Link to="/about" onClick={handleRestriction} className="card-link" style={{ color: themeColor, textDecoration: 'none', fontWeight: 'bold' }}>
            {!role ? "🔒 Locked" : "View Profile →"}
          </Link>
        </div>
        <div className="preview-card" style={{ ...cardStyle, opacity: !role ? 0.6 : 1 }}>
          <h4 style={{ color: themeColor }}>🎮GAME ZONE🎮</h4>
          <p style={{ color: themeColor, fontSize: '0.85rem' }}>challenge yourself to my games</p>
          <Link to="/game" onClick={handleRestriction} className="card-link" style={{ color: themeColor, textDecoration: 'none', fontWeight: 'bold' }}>
            {!role ? "🔒 Locked" : "Play Games →"}
          </Link>
        </div>
        {role === 'admin' ? (
          <div className="preview-card admin-card" style={{ ...cardStyle, border: '2px solid #FFCC00' }}>
            <h4 style={{ color: '#FFCC00' }}>🛡️ ADMIN PANEL🛡️</h4>
            <p style={{ color: '#FFCC00', fontSize: '0.85rem' }}>System Controls</p>
            <Link to="/admin-dashboard" className="card-link" style={{ color: '#FFCC00', textDecoration: 'none', fontWeight: 'bold' }}>Access Controls →</Link>
          </div>
        ) : role === 'member' ? (
          <div className="preview-card member-card" style={cardStyle}>
            <h4 style={{ color: themeColor }}>🙋🏻‍♂️MEMBER HUB🙋🏻‍♂️</h4>
            <p style={{ color: themeColor, fontSize: '0.85rem' }}>Exclusive Area</p>
            <Link to="/member-hub" className="card-link" style={{ color: themeColor, textDecoration: 'none', fontWeight: 'bold' }}>Enter Hub →</Link>
          </div>
        ) : (
          <div className="preview-card guest-card" style={{ ...cardStyle, opacity: 0.6 }}>
            <h4 style={{ color: themeColor }}>COMMUNITY</h4>
            <p style={{ color: themeColor, fontSize: '0.85rem' }}>Restricted Access</p>
            <Link to="/login" onClick={handleRestriction} className="card-link" style={{ color: themeColor, textDecoration: 'none', fontWeight: 'bold' }}>🔒 Locked</Link>
          </div>
        )}
      </section>
    </main>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [isNight, setIsNight] = useState(false);
  const [hasRegistered, setHasRegistered] = useState(false);
  
  const [role, setRole] = useState(localStorage.getItem("userRole"));
  
  const [userAvatar, setUserAvatar] = useState(null);

  useEffect(() => {

    const registrationStatus = localStorage.getItem("hasRegistered");
    if (registrationStatus === "true") setHasRegistered(true);

    const currentUsername = localStorage.getItem("username");
    if (currentUsername) {

      const savedAvatar = localStorage.getItem(`avatar_${currentUsername}`);
      setUserAvatar(savedAvatar);
    }

    const hasLoaded = sessionStorage.getItem("hasLoaded");
    if (hasLoaded) {
      setLoading(false);
    } else {
      const timer = setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => {
          setLoading(false);
          sessionStorage.setItem("hasLoaded", "true");
        }, 500);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [role]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    const currentUsername = localStorage.getItem("username");

    if (file && currentUsername) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setUserAvatar(base64);

        localStorage.setItem(`avatar_${currentUsername}`, base64);

        const creds = JSON.parse(localStorage.getItem("userCredentials"));
        if (creds && creds.username === currentUsername) {
          creds.avatar = base64;
          localStorage.setItem("userCredentials", JSON.stringify(creds));
        }
        alert("Portrait Updated! Looking good! 🚀");
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please login first to upload a profile picture.");
    }
  };

  const handleLogout = () => {

    localStorage.removeItem("userRole");
    localStorage.removeItem("username"); 
    setRole(null);
    setUserAvatar(null);
    window.location.href = "/"; 
  };

  if (loading) {
    return (
      <div className={`loader-body ${fadeOut ? 'fade-out' : ''}`}>
        <div className="loader-container">
          <div className="floating-logo">👾</div>
          <h1>Welcome to my space</h1>
          <div className="spinner"></div>
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className={`App ${isNight ? 'night' : 'day'}`}>
        <header className="super-header">
          <div className="header-left"><h1 className="logo">My Space</h1></div>
          <div className="header-center">
            <button className="toggle-btn" onClick={() => setIsNight(!isNight)}>
              {isNight ? '🌞 Day' : '🌙 Night'}
            </button>
          </div>
          <nav className="header-right">
            <ul style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/contact">CONTACT</Link></li>

              {role && (
                <li style={{ display: 'flex', alignItems: 'center' }}>
                  <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ 
                      width: '32px', height: '32px', borderRadius: '50%', 
                      border: `2px solid ${isNight ? '#FFCC00' : 'white'}`, 
                      overflow: 'hidden', background: '#333', display: 'flex',
                      justifyContent: 'center', alignItems: 'center'
                    }}>
                      {userAvatar ? 
                        <img src={userAvatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 
                        <span style={{fontSize: '1rem'}}>👤</span>
                      }
                    </div>
                    <input type="file" onChange={handleAvatarChange} hidden accept="image/*" />
                  </label>
                </li>
              )}

              <li>
                {role ? (
                  <button onClick={handleLogout} className="logout-nav-btn" style={{ background: 'rgba(255, 77, 77, 0.2)', border: '1px solid #ff4d4d', color: '#ff4d4d', padding: '5px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>LOGOUT</button>
                ) : (
                  <Link to="/login" style={{ color: hasRegistered ? '#00FF00' : 'inherit' }}>LOGIN</Link>
                )}
              </li>
            </ul>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<HomePage isNight={isNight} role={role} />} />
          <Route path="/home" element={<HomePage isNight={isNight} role={role} />} />
          <Route path="/about" element={role ? <GuestPage isNight={isNight} /> : <Navigate to="/login" />} />
          <Route path="/game" element={role ? <GameZone isNight={isNight} /> : <Navigate to="/login" />} />
          <Route path="/member-hub" element={(role === 'member' || role === 'admin') ? <MemberZone isNight={isNight} /> : <Navigate to="/login" />} />
          <Route path="/contact" element={<ContactsPage isNight={isNight} />} />
          <Route path="/login" element={<LoginPage isNight={isNight} />} />
          <Route path="/register" element={<RegisterPage isNight={isNight} setHasRegistered={setHasRegistered} />} /> 
          <Route path="/admin-dashboard" element={role === 'admin' ? <AdminDashboard isNight={isNight} /> : <Navigate to="/" />} />
          <Route path="/my-game" element={<MyGame />} /> 
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <footer><p>Made by Gbicera from BSCS_3F | 2026</p></footer>
      </div>
    </Router>
  );
}

export default App;
