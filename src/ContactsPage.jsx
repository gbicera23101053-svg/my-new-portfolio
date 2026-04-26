import React, { useState, useEffect } from 'react';
import './App.css';

const ContactsPage = ({ isNight, isAdmin }) => {
  const modeColor = isNight ? '#FFCC00' : '#FFFFFF';
  const currentUsername = localStorage.getItem("username") || "Guest";

  // 1. Kuhanin lahat ng users mula sa registration storage mo
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    // Load users (Assuming naka-save sila as 'users' array sa localStorage)
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    // Tanggalin ang Admin sa listahan ng members na kakausapin
    const membersOnly = savedUsers.filter(u => u.username !== 'admin'); 
    setUsers(membersOnly);
    
    // Default selected user para kay admin
    if (isAdmin && membersOnly.length > 0) {
      setSelectedUser(membersOnly[0]);
    } else if (!isAdmin) {
      // Kung member, ang "kausap" nya ay laging si Admin
      setSelectedUser({ username: 'admin', name: 'Admin Support' });
    }

    // Load global messages
    const savedMsgs = JSON.parse(localStorage.getItem("chat_messages")) || [];
    setMessages(savedMsgs);
  }, [isAdmin]);

  const handleSendMessage = () => {
    if (!input.trim() || !selectedUser) return;

    const newMessage = {
      id: Date.now(),
      sender: currentUsername, // Sino ang nag-send
      receiver: isAdmin ? selectedUser.username : 'admin', // Kanino papunta
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMsgs = [...messages, newMessage];
    setMessages(updatedMsgs);
    localStorage.setItem("chat_messages", JSON.stringify(updatedMsgs));
    setInput('');
  };

  // Filter messages para ipakita lang ang convo ng Admin + Selected User
  const filteredMessages = messages.filter(msg => {
    if (isAdmin) {
      return (msg.sender === currentUsername && msg.receiver === selectedUser?.username) ||
             (msg.sender === selectedUser?.username && msg.receiver === currentUsername);
    } else {
      return (msg.sender === currentUsername && msg.receiver === 'admin') ||
             (msg.sender === 'admin' && msg.receiver === currentUsername);
    }
  });

  return (
    <div className={`App ${isNight ? 'night' : 'day'}`}>
      <main className="content-area">
        <div className="chat-layout-container" style={{ borderColor: modeColor }}>
          
          {/* SIDEBAR: Dito lilitaw lahat ng Members na nag-login */}
          {isAdmin && (
            <aside className="chat-sidebar" style={{ borderRight: `1px solid ${modeColor}33` }}>
              <div className="sidebar-header" style={{ color: modeColor }}>Members</div>
              <div className="member-list">
                {users.map((user, idx) => (
                  <div 
                    key={idx} 
                    className={`member-item ${selectedUser?.username === user.username ? 'active' : ''}`}
                    onClick={() => setSelectedUser(user)}
                  >
                    <div className="member-avatar" style={{ background: modeColor, color: '#001144', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="member-info">
                      <span className="member-name">{user.username}</span>
                      <small style={{ fontSize: '0.6rem', opacity: 0.5 }}>Click to chat</small>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          )}

          <section className="chat-main">
            <header className="chat-header" style={{ borderBottom: `1px solid ${modeColor}33` }}>
              <div className="active-user">
                <div className="header-avatar" style={{ background: modeColor, color: '#001144', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%', width: '40px', height: '40px', fontWeight: 'bold' }}>
                   {isAdmin ? selectedUser?.username?.charAt(0).toUpperCase() : 'A'}
                </div>
                <div className="header-text">
                  <strong style={{ color: modeColor }}>
                    {isAdmin ? `Chatting with: ${selectedUser?.username}` : "Admin Support"}
                  </strong>
                  <small>Real-time</small>
                </div>
              </div>
            </header>

            <div className="chat-messages">
              {filteredMessages.length === 0 && (
                <p style={{ textAlign: 'center', opacity: 0.5, marginTop: '20px' }}>No messages yet. Start the conversation!</p>
              )}
              {filteredMessages.map((msg, index) => {
                const isMe = msg.sender === currentUsername;
                return (
                  <div key={index} className={`message-row ${isMe ? 'me' : 'them'}`}>
                    <div className="bubble-group">
                      <div className="bubble" style={{ 
                        background: isMe ? modeColor : 'rgba(255,255,255,0.1)',
                        color: isMe ? '#001144' : '#FFF'
                      }}>
                        {msg.text}
                      </div>
                      <span className="msg-time">{msg.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <footer className="chat-input-area">
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button onClick={handleSendMessage} style={{ background: modeColor, color: '#001144' }}>Send</button>
            </footer>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ContactsPage;