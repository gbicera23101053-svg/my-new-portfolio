import React from 'react';
import './App.css'; 

const GuestPage = ({ isNight }) => {

  const textColor = isNight ? '#FFCC00' : '#FFFFFF';

  return (
    <div className={`page-body ${isNight ? 'night' : 'day'}`}>
      <main className="content-area">
       
        <section className="hero" style={{ color: textColor }}>
          <h1>Welcome to my About Me Space</h1>
          <p>Thank you for visiting! Feel free to read something about my interests and journey below.</p>
        </section>

        <section className="hero" style={{ marginTop: '20px', color: textColor }}>
          <div className="guest-links" style={{ marginBottom: '20px' }}>
             <span style={{ fontWeight: 'bold', textDecoration: 'underline', color: textColor }}>[ABOUT ME]</span>
             <a href="/game" style={{ margin: '0 15px', color: 'inherit' }}>GAME ZONE</a>
          
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '30px', textAlign: 'left', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <h3>My Story</h3>
              <p>“Welcome to my space! If you’re interested in collaborations, projects, or just want to connect, feel free to leave a message.”</p>
              <p style={{ marginTop: '15px' }}>
                As a BSCS student, I find joy in exploring how technology shapes our world. 
                My interests range from basic web development to logic building.
              </p>
            </div>
            <div style={{ flex: '0' }}>
              <img 
                src="/pics/pic1.jpg" 
                alt="My Picture" 
                style={{ borderRadius: '20px', border: `2px solid ${textColor}`, width: '250px' }} 
              />
            </div>
          </div>
        </section>

        <div className="previews">
          <div className="preview-card" style={{ color: textColor }}>
            <h4>Coding</h4>
            <p>Exploring HTML, CSS, and Logic building.</p>
          </div>
          <div className="preview-card" style={{ color: textColor }}>
            <h4>Future Goals</h4>
            <p>Becoming a skilled professional in Computer Science and a scientist.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GuestPage;