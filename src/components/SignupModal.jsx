// // src/components/SignupModal.jsx

import React, { useState, useRef, useEffect } from 'react';

// const countryCodes = [
//   { code: '+91', label: 'India' },
//   { code: '+1', label: 'USA' },
//   { code: '+44', label: 'UK' },
//   // Add more as needed
// ];

// const SignupModal = ({ onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '', countryCode: '+91', mobile: '', otp: '' });
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('info'); // 'error' or 'info'
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const timerRef = useRef();

  useEffect(() => {
    if (resendTimer > 0) {
      timerRef.current = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timerRef.current);
  }, [resendTimer]);

  const validateMobile = (mobile) => mobile && /^\d{8,15}$/.test(mobile);
  const validateEmail = (email) => email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const validatePassword = (pw) => pw && pw.length >= 6;
  const validateName = (name) => name && name.trim().length >= 2;

  const handleSendOtp = () => {
    // Don't clear msg here, so error stays visible
    setMsgType('error');
    if (!validateMobile(form.mobile)) {
      setMsg('Enter a valid mobile number (8-15 digits).');
      return;
    }
    setMsgType('info');
    // Simulate OTP send
    const otp = (Math.floor(100000 + Math.random() * 900000)).toString();
    setGeneratedOtp(otp);
    setOtpSent(true);
    setResendTimer(30);
    setMsg(`OTP sent to ${form.countryCode} ${form.mobile}. (Demo OTP: ${otp})`);
  };

  const handleVerifyOtp = () => {
    setMsg('');
    setMsgType('error');
    if (!form.otp || form.otp.length !== 6) {
      setMsg('Enter the 6-digit OTP.');
      return;
    }
    if (form.otp === generatedOtp) {
      setOtpVerified(true);
      setMsgType('info');
      setMsg('Mobile number verified!');
    } else {
      setMsg('Invalid OTP.');
    }
  };

  // const handleSignup = () => {
  //   setMsg('');
  //   setMsgType('error');
  //   if (!validateName(form.name)) {
  //     setMsg('Enter a valid name (at least 2 characters).');
  //     return;
  //   }
  //   if (!validateEmail(form.email)) {
  //     setMsg('Enter a valid email address.');
  //     return;
  //   }
  //   if (!validatePassword(form.password)) {
  //     setMsg('Password must be at least 6 characters.');
  //     return;
  //   }
  //   if (!validateMobile(form.mobile)) {
  //     setMsg('Enter a valid mobile number (8-15 digits).');
  //     return;
  //   }
  //   if (!otpVerified) {
  //     setMsg('Please verify your mobile number by entering the OTP sent to your phone.');
  //     return;
  //   }
  //   const users = JSON.parse(localStorage.getItem('users')) || [];
  //   const existsEmail = users.find(u => u.email === form.email);
  //   if (existsEmail) {
  //     setMsg('User already registered with this email!');
  //     return;
  //   }
  //   const existsMobile = users.find(u => u.countryCode === form.countryCode && u.mobile === form.mobile);
  //   if (existsMobile) {
  //     setMsg('This mobile number is already registered with another account!');
  //     return;
  //   }
  //   // Save mobile as phone for profile compatibility
  //   const userObj = { ...form, phone: form.mobile };
  //   users.push(userObj);
  //   localStorage.setItem('users', JSON.stringify(users));
  //   localStorage.setItem('adminUserUpdates', JSON.stringify(users));
  //   setMsgType('info');
  //   setMsg('Signup successful!');
  // };
const handleSignup = () => {
  setMsg('');
  setMsgType('error');
  const errors = {};
  if (!validateName(form.name)) {
    errors.name = 'Enter a valid name (at least 2 characters).';
  }
  if (!validateEmail(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!validatePassword(form.password)) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (!validateMobile(form.mobile)) {
    errors.mobile = 'Enter a valid mobile number (8-15 digits).';
  }
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (form.email && users.find(u => u.email === form.email)) {
    errors.email = 'User already registered with this email!';
  }
  if (form.mobile && users.find(u => u.countryCode === form.countryCode && u.mobile === form.mobile)) {
    errors.mobile = 'This mobile number is already registered with another account!';
  }
  // Only show OTP error if all other fields are valid
  if (Object.keys(errors).length === 0 && !otpVerified) {
    errors.otp = 'Please verify your mobile number by entering the OTP sent to your phone.';
  }
  setFieldErrors(errors);
  if (Object.keys(errors).length > 0) {
    return;
  }
  // Save mobile as phone for profile compatibility
  const userObj = { ...form, phone: form.mobile };
  users.push(userObj);
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('adminUserUpdates', JSON.stringify(users));
  setMsgType('info');
  setMsg('Signup successful!');
  setFieldErrors({});
};
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded w-80">
        <h2 className="text-xl font-bold mb-4">Signup</h2>
        {msg && (
          <p className={msgType === 'error' ? 'text-red-600' : 'text-green-600'}>{msg}</p>
        )}
        <input type="text" placeholder="Name" className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input type="email" placeholder="Email" className="input mt-2" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" placeholder="Password" className="input mt-2" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <div className="flex mt-2 gap-2">
          <select className="input w-24" value={form.countryCode} onChange={e => setForm({...form, countryCode: e.target.value})}>
            {countryCodes.map(c => <option key={c.code} value={c.code}>{c.code} ({c.label})</option>)}
          </select>
          <input type="tel" placeholder="Mobile Number" className="input flex-1" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value.replace(/\D/g, '')})} maxLength={15} />
        </div>
        {!otpVerified && (
          <>
            {!otpSent ? (
              <button className="btn mt-2 bg-blue-600 text-white w-full" onClick={handleSendOtp}>Send OTP</button>
            ) : (
              <div className="mt-2">
                <input type="text" placeholder="Enter OTP" className="input w-full" value={form.otp} onChange={e => setForm({...form, otp: e.target.value.replace(/\D/g, '')})} maxLength={6} />
                <button className="btn mt-2 bg-green-600 text-white w-full" onClick={handleVerifyOtp}>Verify OTP</button>
                <button
                  className="btn mt-2 bg-blue-500 text-white w-full disabled:opacity-50"
                  onClick={handleSendOtp}
                  disabled={resendTimer > 0}
                >
                  {resendTimer > 0 ? `Resend OTP (${resendTimer}s)` : 'Resend OTP'}
                </button>
              </div>
            )}
          </>
        )}
        <button className="btn mt-4 bg-green-600 text-white w-full" onClick={handleSignup}>Signup</button>
        <button className="btn mt-2 bg-gray-300 w-full" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
// };

export default SignupModal;
