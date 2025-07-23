// src/components/SignupModal.jsx
import React, { useState } from 'react';

const SignupModal = ({ onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');

  const handleSignup = () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const exists = users.find(u => u.email === form.email);
    if (exists) {
      setMsg("User already registered!");
      return;
    }

    users.push(form);
    localStorage.setItem('users', JSON.stringify(users));
    setMsg("Signup successful!");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded w-80">
        <h2 className="text-xl font-bold mb-4">Signup</h2>
        {msg && <p className="text-green-600">{msg}</p>}
        <input type="text" placeholder="Name" className="input" onChange={e => setForm({...form, name: e.target.value})} />
        <input type="email" placeholder="Email" className="input mt-2" onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" placeholder="Password" className="input mt-2" onChange={e => setForm({...form, password: e.target.value})} />
        <button className="btn mt-4 bg-green-600 text-white" onClick={handleSignup}>Signup</button>
        <button className="btn mt-2 bg-gray-300" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default SignupModal;
