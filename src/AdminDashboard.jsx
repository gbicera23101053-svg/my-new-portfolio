import React, { useState, useEffect } from 'react';

const AdminDashboard = ({ isNight }) => {
  const themeColor = isNight ? '#FFCC00' : '#FFFFFF';
  
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [adminPost, setAdminPost] = useState("");

  const loadRegistryData = () => {

    const allRegistered = JSON.parse(localStorage.getItem("allUsers")) || [];
    setUsers(allRegistered); 

    const savedPosts = JSON.parse(localStorage.getItem("communityPosts")) || [];
    setPosts(savedPosts);
  };

  useEffect(() => {
    loadRegistryData();
  }, []);

  const getAvatar = (username) => {
    return localStorage.getItem(`avatar_${username}`) || null;
  };

  const handleAdminPost = (e) => {
    e.preventDefault();
    if (!adminPost.trim()) return;
    const currentAdmin = "Gbicera"; 
    const newPost = {
      id: Date.now(),
      author: currentAdmin,
      display_name: "Admin_Gabby", 
      content: adminPost,
      timestamp: new Date().toLocaleString(),
      avatar: getAvatar(currentAdmin) 
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts));
    setAdminPost("");
    alert("Broadcast dispatched! 🚀");
  };

  const handleUserAction = (username, action) => {

    let allRegistered = JSON.parse(localStorage.getItem("allUsers")) || [];

    if (action === 'DEL') {
      if (window.confirm(`⚠️ VAPORIZE: Sigurado ka bang buburahin si ${username}?`)) {
        const updatedRegistry = allRegistered.filter(u => u.username !== username);
        localStorage.setItem("allUsers", JSON.stringify(updatedRegistry));
        localStorage.removeItem(`avatar_${username}`);
        alert("System: Account fully wiped. 🗑️");
        loadRegistryData();
      }
    } else {

      const updatedRegistry = allRegistered.map(user => {
        if (user.username === username) {
          let newStatus = 'Active';
          if (action === 'BAN') {
            newStatus = user.status === 'Banned' ? 'Active' : 'Banned';
          } else if (action === 'FREEZE') {
            newStatus = user.status === 'Frozen' ? 'Active' : 'Frozen';
          }
          return { ...user, status: newStatus };
        }
        return user;
      });

      localStorage.setItem("allUsers", JSON.stringify(updatedRegistry));

      setUsers(updatedRegistry);
      
      const targetUser = updatedRegistry.find(u => u.username === username);
      alert(`System: ${username} status is now ${targetUser.status.toUpperCase()}`);
    }
  };

  const handleDeletePost = (postId) => {
    if (window.confirm("🛡️ Admin: Remove this transmission?")) {
      const updated = posts.filter(p => p.id !== postId);
      setPosts(updated);
      localStorage.setItem("communityPosts", JSON.stringify(updated));
    }
  };

  return (
    <main style={{ display: 'flex', height: 'calc(100vh - 80px)', padding: '20px', gap: '20px', overflow: 'hidden' }}>

      <section style={{ 
        flex: '0 0 350px', 
        background: 'rgba(0, 12, 48, 0.95)', 
        border: `2px solid ${themeColor}`, 
        borderRadius: '15px', 
        padding: '20px', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>
        <h3 style={{ color: themeColor, marginBottom: '20px', fontSize: '1rem' }}>🔵 CITIZENS REGISTRY</h3>
        
        <div style={{ overflowY: 'auto', flexGrow: 1 }}>
          {users.length > 0 ? users.map((u, i) => (
            <div key={i} style={{ 
              background: 'rgba(255,255,255,0.03)', padding: '15px', 
              borderRadius: '12px', marginBottom: '12px', border: '1px solid rgba(255,255,255,0.1)' 
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ position: 'relative' }}>
                  <img 
                    src={getAvatar(u.username) || 'https://via.placeholder.com/45'} 
                    style={{ width: '45px', height: '45px', borderRadius: '50%', objectFit: 'cover', border: `2px solid ${themeColor}` }} 
                    alt="pfp" 
                  />
                  <div style={{ 
                    position: 'absolute', bottom: '2px', right: '2px', width: '12px', height: '12px', 
                    background: u.status === 'Banned' ? '#ff4d4d' : u.status === 'Frozen' ? '#00ccff' : '#00FF00', 
                    borderRadius: '50%', border: '2px solid #000c30' 
                  }}></div>
                </div>

                <div style={{ flexGrow: 1 }}>
                  <p style={{ color: 'white', margin: '0 0 5px 0', fontWeight: 'bold' }}>{u.username}</p>
                  <p style={{ fontSize: '0.65rem', color: u.status === 'Banned' ? '#ff4d4d' : u.status === 'Frozen' ? '#00ccff' : '#00FF00', marginBottom: '10px' }}>
                    ● Status: {u.status || 'Active'}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => handleUserAction(u.username, 'BAN')} style={{ flex: 1, background: u.status === 'Banned' ? '#FFCC00' : '#ff4d4d', color: u.status === 'Banned' ? 'black' : 'white', border: 'none', padding: '5px 0', borderRadius: '4px', fontSize: '0.6rem', cursor: 'pointer', fontWeight: 'bold' }}>
                      {u.status === 'Banned' ? 'UNBAN' : 'BAN'}
                    </button>
                    <button onClick={() => handleUserAction(u.username, 'FREEZE')} style={{ flex: 1, background: u.status === 'Frozen' ? '#FFCC00' : '#00ccff', color: 'black', border: 'none', padding: '5px 0', borderRadius: '4px', fontSize: '0.6rem', cursor: 'pointer', fontWeight: 'bold' }}>
                      {u.status === 'Frozen' ? 'UNFREEZE' : 'FREEZE'}
                    </button>
                    <button onClick={() => handleUserAction(u.username, 'DEL')} style={{ flex: 1, background: 'none', border: '1px solid #ff4d4d', color: '#ff4d4d', padding: '5px 0', borderRadius: '4px', fontSize: '0.6rem', cursor: 'pointer' }}>DEL</button>
                  </div>
                </div>
              </div>
            </div>
          )) : <p style={{color: 'white', textAlign: 'center', fontSize: '0.8rem'}}>No citizens found in registry.</p>}
        </div>
      </section>

      <section style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '10px' }}>
        <div style={{ background: 'rgba(0,17,68,0.9)', padding: '20px', borderRadius: '15px', border: `2px solid ${themeColor}`, marginBottom: '25px' }}>
          <h4 style={{ color: themeColor, margin: '0 0 10px 0' }}>📢 SYSTEM BROADCAST</h4>
          <textarea value={adminPost} onChange={(e) => setAdminPost(e.target.value)} placeholder="Announce something..." style={{ width: '100%', minHeight: '60px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid #444', borderRadius: '8px', padding: '10px' }} />
          <button onClick={handleAdminPost} style={{ marginTop: '10px', background: themeColor, color: 'black', border: 'none', padding: '8px 25px', borderRadius: '8px', fontWeight: 'bold' }}>SEND</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {posts.map(post => (
            <div key={post.id} style={{ background: 'rgba(0, 17, 68, 0.95)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
              <button onClick={() => handleDeletePost(post.id)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255, 77, 77, 0.1)', border: '1px solid #ff4d4d', color: '#ff4d4d', borderRadius: '6px', padding: '4px 10px' }}>REMOVE</button>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <img src={getAvatar(post.author) || 'https://via.placeholder.com/40'} style={{ width: '35px', height: '35px', borderRadius: '50%', border: `1px solid ${themeColor}` }} alt="user" />
                <div>
                  <p style={{ color: themeColor, fontWeight: 'bold', margin: 0 }}>{post.display_name || post.author}</p>
                  <small style={{ color: 'white', opacity: 0.5 }}>{post.timestamp}</small>
                </div>
              </div>
              <p style={{ color: 'white', marginTop: '15px' }}>{post.content}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;