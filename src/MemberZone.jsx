import React, { useState, useEffect } from 'react';

const MemberZone = ({ isNight }) => {
  const themeColor = isNight ? '#FFCC00' : '#FFFFFF';
  const [newPost, setNewPost] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [posts, setPosts] = useState([]);

  const [isFrozen, setIsFrozen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const getAvatar = (username) => {
    return localStorage.getItem(`avatar_${username}`) || null;
  };

  const getCitizenStatus = (username) => {

    const currentCreds = JSON.parse(localStorage.getItem("userCredentials"));
    if (currentCreds && currentCreds.username === username) {
      return currentCreds.status;
    }
    return null;
  };

  const loadTransmissionsAndStatus = () => {

    const savedPosts = JSON.parse(localStorage.getItem("communityPosts")) || [];
    setPosts(savedPosts);

    const credentials = JSON.parse(localStorage.getItem("userCredentials"));
    if (credentials) {
      setCurrentUser(credentials.username);

      if (credentials.status === 'Frozen') {
        setIsFrozen(true);
      } else {
        setIsFrozen(false);
      }
    }
  }

  useEffect(() => {
    loadTransmissionsAndStatus();

    window.addEventListener('storage', loadTransmissionsAndStatus);
    return () => window.removeEventListener('storage', loadTransmissionsAndStatus);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size < 2 * 1024 * 1024) { // Max 2MB
      const reader = new FileReader();
      reader.onloadend = () => setNewImage(reader.result);
      reader.readAsDataURL(file);
    } else {
      alert("❌ Image too large (Max 2MB)");
    }
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();

    if (isFrozen) {
      alert("⚠️ Restricted Transmission: Sector Admin has frozen your sector. New transmissions are prohibited.");
      return;
    }

    if (getCitizenStatus(currentUser) === 'Frozen') {
      setIsFrozen(true);
      alert("⚠️ Restricted Transmission: The system detected your sector is frozen. Transmission canceled.");
      return;
    }

    if (!newPost && !newImage) return;

    const avatarData = getAvatar(currentUser); 
    
    const postToAdd = {
      id: Date.now(),
      author: currentUser,
      content: newPost,
      image: newImage,
      avatar: avatarData,
      timestamp: new Date().toLocaleString()
    };

    const updatedPosts = [postToAdd, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts));
    
    setNewPost("");
    setNewImage(null);
    e.target.reset();
  };

  return (
    <main className="content-area">
      <section className="hero" style={{ backdropFilter: 'blur(5px)' }}>
        <h2 style={{ color: themeColor }}>🛰️ COMMUNITY HUB</h2>
        <p style={{ color: 'white' }}>Sector 3F | Share your Transmissions</p>
      </section>

      <section style={{ 
        background: 'rgba(0, 12, 48, 0.85)', padding: '25px', 
        borderRadius: '20px', maxWidth: '600px', margin: '0 auto 30px auto',
        border: `2px solid ${isFrozen ? '#ff4d4d' : themeColor}`, 
        backdropFilter: 'blur(10px)'
      }}>
        <form onSubmit={handlePostSubmit}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
            <div style={{ 
              width: '45px', height: '45px', borderRadius: '50%', 
              border: `2px solid ${isFrozen ? '#ff4d4d' : themeColor}`, 
              overflow: 'hidden', background: '#333'
            }}>
              {getAvatar(currentUser) ? 
                <img src={getAvatar(currentUser)} alt="pfp" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 
                <div style={{ textAlign: 'center', lineHeight: '45px', fontSize: '1.2rem', color: themeColor }}>👤</div>
              }
            </div>
            <p style={{ color: isFrozen ? '#ff4d4d' : 'white', margin: 0, fontWeight: 'bold', fontSize: '1rem' }}>
              {currentUser || "Sector Citizen"} 
              {isFrozen && <span style={{fontSize: '0.8rem', opacity: 0.7, color: '#ff4d4d'}}> (FROZEN TRANSMISSIONS)</span>}
            </p>
          </div>

          <div style={{ marginBottom: '15px' }}>

            <textarea 
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder={isFrozen ? "ADMIN HAS FROZEN YOUR SECTOR. CANNOT TRANSMIT." : "What's on your mind, Citizen?"}
              disabled={isFrozen} // Eto yung sikreto!
              style={{ 
                width: '100%', minHeight: '80px', background: 'rgba(255,255,255,0.05)', 
                color: isFrozen ? '#ff4d4d' : 'white', border: '1px solid #444', 
                borderRadius: '10px', padding: '15px', fontSize: '1rem', outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px' }}>
            <label style={{ fontSize: '0.9rem', color: isFrozen ? '#ff4d4d' : themeColor, cursor: isFrozen ? 'not-allowed' : 'pointer', border: `1px solid ${isFrozen ? '#ff4d4d' : themeColor}`, padding: '5px 12px', borderRadius: '5px', opacity: isFrozen ? 0.6 : 1 }}>
              📷 Add Photo (Max 2MB)

              <input type="file" onChange={handleFileChange} hidden accept="image/*" disabled={isFrozen} />
            </label>

            <button type="submit" className="game-btn" style={{ padding: '8px 30px', background: isFrozen ? 'none' : themeColor, color: isFrozen ? '#ff4d4d' : 'black', border: isFrozen ? '1px solid #ff4d4d' : 'none', fontWeight: 'bold' }} disabled={isFrozen}>
              {isFrozen ? "🔒 LOCKED" : "POST"}
            </button>
          </div>
        </form>
      </section>

      <section style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 style={{ color: themeColor, fontSize: '1rem' }}>📡 RECENT ACTIVITY</h3>
        
        {posts.length > 0 ? posts.map(post => (
          <div key={post.id} style={{ 
            background: 'rgba(0, 17, 68, 0.95)', padding: '20px', 
            borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        
              <div style={{ 
                width: '40px', height: '40px', borderRadius: '50%', 
                border: `2px solid ${themeColor}`, overflow: 'hidden', background: '#222'
              }}>
                <img 
                  src={getAvatar(post.author) || 'https://via.placeholder.com/40'} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  alt="avatar"
                />
              </div>
              <div>
                <p style={{ color: themeColor, fontWeight: 'bold', margin: 0, fontSize: '0.95rem' }}>{post.author}</p>
                <small style={{ color: 'white', opacity: 0.5 }}>{post.timestamp}</small>
              </div>
            </div>
            
            <p style={{ color: 'white', marginTop: '15px', fontSize: '1rem', lineHeight: '1.5' }}>{post.content}</p>

            {post.image && (
              <div style={{ marginTop: '15px', borderRadius: '10px', overflow: 'hidden', background: '#000', border: '1px solid rgba(255,255,255,0.1)' }}>
                <img src={post.image} style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', display: 'block' }} alt="Transmission" />
              </div>
            )}
          </div>
        )) : <p style={{ color: 'white', textAlign: 'center', opacity: 0.5 }}>Sector quiet. No active transmissions detected.</p>}
      </section>
    </main>
  );
};

export default MemberZone;