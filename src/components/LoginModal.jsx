// src/components/LoginModal.jsx
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginModal = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const matched = users.find(u => u.email === email && u.password === password);

    if (!matched) {
      setError("Invalid email or password!");
    } else {
      login(matched);
      onClose();
      navigate('/');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        {error && <p className="text-red-600">{error}</p>}
        <input type="email" placeholder="Email" className="input" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="input mt-2" onChange={e => setPassword(e.target.value)} />
        <button className="btn mt-4 bg-blue-600 text-white" onClick={handleLogin}>Login</button>
        <button className="btn mt-2 bg-gray-300" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default LoginModal;
