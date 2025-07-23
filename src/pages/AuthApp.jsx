import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import PopupMessage from '../components/PopupMessage';

export default function AuthApp() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.endsWith('@gmail.com')) {
      return setMessage({ type: 'error', text: 'Use only @gmail.com emails.' });
    }
    login({ email, name: email.split('@')[0] });
    setMessage({ type: 'success', text: 'Logged in successfully!' });
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h2 className="text-xl font-semibold mb-4">Login</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full mb-3 px-3 py-2 border rounded" />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full mb-4 px-3 py-2 border rounded" />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
        {message && <PopupMessage type={message.type} text={message.text} />}
      </form>
    </div>
  );
}

