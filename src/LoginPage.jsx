import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = ({ isNight }) => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.id]: e.target.value });
    if (error) setError(""); 
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const ADMIN_USER = "Gbicera";
    const ADMIN_PASS = "Gabicera06";

    if (!loginData.username || !loginData.password) {
      setError("Please enter your credentials");
      return;
    }

    // 1. ADMIN BYPASS
    if (loginData.username === ADMIN_USER && loginData.password === ADMIN_PASS) {
      const adminData = { username: ADMIN_USER, role: "admin", status: "Active" };
      localStorage.setItem("userRole", "admin");
      localStorage.setItem("username", ADMIN_USER);
      localStorage.setItem("userCredentials", JSON.stringify(adminData));
      alert("Welcome back, Boss Gabby! 🛡️");
      window.location.href = '/admin-dashboard'; 
      return;
    }

    // 2. REGISTRY CHECK (allUsers)
    const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    const foundUser = allUsers.find(u => u.username === loginData.username);

    if (!foundUser || foundUser.password !== loginData.password) {
      setError("Invalid username or password.");
      return;
    }

    // 🛡️ 3. BAN CHECK: Harang sa pinto
    if (foundUser.status === 'Banned') {
      setError("🚫 ACCESS DENIED: Your account is BANNED from this sector.");
      return;
    }

    // 4. SUCCESS: Save updated session
    localStorage.setItem("userRole", "member");
    localStorage.setItem("username", foundUser.username);
    localStorage.setItem("userCredentials", JSON.stringify(foundUser));
    
    if (foundUser.status === 'Frozen') {
      alert("Login Successful! ⚠️ Account Status: FROZEN (View-only mode).");
    } else {
      alert("Login Successful! Welcome to Space. 🚀");
    }

    window.location.href = '/home'; 
  };

  const labelStyle = { color: isNight ? '#FFCC00' : '#FFFFFF', fontWeight: 'bold' };

  return (
    <main className="content-area">
      <section className="form-section" style={{ 
        background: 'rgba(0, 12, 48, 0.85)', padding: '40px', 
        borderRadius: '20px', maxWidth: '400px', margin: '50px auto'
      }}>
        <h2 style={{ color: isNight ? '#FFCC00' : '#FFFFFF', textAlign: 'center', marginBottom: '30px' }}>LOGIN</h2>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle} htmlFor="username">Username:</label>
            <input type="text" id="username" onChange={handleChange} style={{ width: '100%', padding: '12px', marginTop: '8px', borderRadius: '8px' }} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle} htmlFor="password">Password:</label>
            <div style={{ position: 'relative' }}>
              <input type={showPassword ? 'text' : 'password'} id="password" onChange={handleChange} style={{ width: '100%', padding: '12px', marginTop: '8px', borderRadius: '8px' }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '10px', top: '55%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          {error && <p style={{ color: '#ff4d4d', fontSize: '13px', textAlign: 'center', fontWeight: 'bold' }}>⚠️ {error}</p>}
          <button type="submit" className="game-btn" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>LOGIN</button>
        </form>
        <p style={{ color: 'white', textAlign: 'center', marginTop: '25px' }}>
          No account? <Link to="/register" style={{ color: '#FFCC00', fontWeight: 'bold' }}>Register Now</Link>
        </p>
      </section>
    </main>
  );
};

export default LoginPage;