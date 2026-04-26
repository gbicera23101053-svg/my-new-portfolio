import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage = ({ isNight, setHasRegistered }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fname: '', mname: '', lname: '', age: '',
    email: '', username: '', password: '',
    bday: '', gender: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData({
      fname: '', mname: '', lname: '', age: '',
      email: '', username: '', password: '',
      bday: '', gender: ''
    });
    setErrors({});
  }, []);

  const ADMIN_USER = "Gbicera"; 
  const ADMIN_PASS = "Gabicera06";

  const fieldNames = {
    fname: "First Name", mname: "Middle Name", lname: "Last Name",
    age: "Age", email: "Email", username: "Username",
    password: "Password", bday: "Birthday", gender: "Gender"
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) setErrors({ ...errors, [e.target.id]: "" });
  };

  const validateAge = (birthdate) => {
    const today = new Date();
    const birthDate = new Date(birthdate);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const handleRegister = (e) => {
    if (e) e.preventDefault();
    let newErrors = {};

    // 1. Validation for empty fields
    Object.keys(formData).forEach(field => {
      if (!formData[field]) newErrors[field] = `${fieldNames[field]} field is empty`;
    });

    //Age
    if (formData.bday && !newErrors.bday) {
      if (validateAge(formData.bday) < 18) newErrors['bday'] = "You must be 18 years old or above";
    }

    const existingUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    const isUsernameTaken = existingUsers.some(user => user.username === formData.username);

    if (isUsernameTaken || formData.username === ADMIN_USER) {
      if (formData.username === ADMIN_USER && formData.password !== ADMIN_PASS) {
        newErrors['username'] = "This username is reserved for Administrator only.";
      } else if (formData.username !== ADMIN_USER) {
        newErrors['username'] = "Username is already taken. Please choose another.";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newUser = { 
      username: formData.username, 
      password: formData.password, 
      role: "",
      status: "Active" //status
    };

    if (formData.username === ADMIN_USER && formData.password === ADMIN_PASS) {
      newUser.role = "admin";
      localStorage.setItem("userCredentials", JSON.stringify(newUser));
      alert("Admin Account Registered! Welcome back, Boss Gabby! 🛡️");
    } else {
      newUser.role = "member";

      //USER INFO
      existingUsers.push(newUser);
      localStorage.setItem("allUsers", JSON.stringify(existingUsers));

      //NO DUPLICATE ACCOUNT
      alert("Registration Successful! Welcome to Space. 🚀");
    }

    if (setHasRegistered) setHasRegistered(true);
    navigate('/login'); 
  };

  const labelStyle = { color: isNight ? '#FFCC00' : '#FFFFFF', fontWeight: 'bold' };
  const errorStyle = { color: '#ff4d4d', fontSize: '11px', display: 'block', marginTop: '2px', fontWeight: 'bold' };

  return (
    <main className="content-area">
      <section className="form-section" style={{ 
        background: 'rgba(0, 17, 68, 0.8)', padding: '30px', 
        borderRadius: '20px', marginTop: '30px', maxWidth: '600px', margin: '50px auto' 
      }}>
        <h2 style={{ color: isNight ? '#FFCC00' : '#FFFFFF', textAlign: 'center', marginBottom: '20px' }}>JOIN THE SPACE</h2>
        
        <form onSubmit={handleRegister} autoComplete="off">
          <table style={{ width: '100%', borderSpacing: '0 10px' }}>
            <tbody>
              {Object.keys(fieldNames).map((id) => (
                <tr key={id}>
                  <td style={{ ...labelStyle, width: '30%' }}>{fieldNames[id]}:</td>
                  <td>
                    {id === 'gender' ? (
                      <select id={id} onChange={handleChange} value={formData[id]} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: errors[id] ? '2px solid #ff4d4d' : 'none' }}>
                        <option value="">-- Select --</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    ) : (
                      <input 
                        type={id === 'password' ? 'password' : id === 'age' ? 'number' : id === 'bday' ? 'date' : 'text'} 
                        id={id} value={formData[id]} onChange={handleChange} 
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: errors[id] ? '2px solid #ff4d4d' : 'none' }} 
                      />
                    )}
                    {errors[id] && <span style={errorStyle}>⚠️ {errors[id]}</span>}
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan="2" align="center">
                  <div style={{ marginTop: '30px' }}>
                    <button type="submit" className="game-btn" style={{ padding: '12px 60px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>REGISTER</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </section>
    </main>
  );
};

export default RegisterPage;