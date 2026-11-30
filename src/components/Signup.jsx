import React, { useState } from 'react';
import './Login.css'; // ✅ Signup.css - Delete - Sho - Login.css - Ba - Use - Kegi!

function Signup({ setPage, setUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    if (name.trim().length < 3) return setError('Name must be at least 3 characters');
    if (!email.includes('@')) return setError('Please enter a valid email');
    if (password.length < 6) return setError('Password must be at least 6 characters');
    setError(''); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (setUser) setUser({ name, email });
      setPage('shop');
    }, 700);
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-logo">⌚ HASHIM <span>WATCHES</span></div>
        <h1>Join Hashim<br />Watches Family.</h1>
        <p>100% Original • Best Price in Peshawar • 1 Year Warranty • Free Delivery</p>
        <div className="login-stats">
          <div><b>10,000+</b><span>Happy Customers</span></div>
          <div><b>500+</b><span>Premium Watches</span></div>
          <div><b>4.9 ⭐</b><span>Customer Rating</span></div>
        </div>
        <div className="login-badge">✨ CREATE ACCOUNT - GET 10% OFF</div>
      </div>
      <div className="login-right">
        <div className="login-card">
          <h2>Create Account 👋</h2>
          <p className="login-sub">Signup to start shopping</p>
          {error && <div className="login-error">⚠️ {error}</div>}
          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <div className="input-box"><span>👤</span><input type="text" placeholder="Enter your name" value={name} onChange={e=>setName(e.target.value)} required /></div>
            <label>Email Address</label>
            <div className="input-box"><span>✉️</span><input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
            <label>Password</label>
            <div className="input-box"><span>🔒</span><input type={showPass?'text':'password'} placeholder="Create password" value={password} onChange={e=>setPassword(e.target.value)} required /><button type="button" className="eye-btn" onClick={()=>setShowPass(!showPass)}>{showPass?'🙈':'👁️'}</button></div>
            <button type="submit" className="login-btn" style={{marginTop:'20px'}} disabled={loading}>{loading?'Creating...':'Create Account →'}</button>
          </form>
          <div className="divider"><span>or</span></div>
          <button className="google-btn" onClick={()=>setPage('shop')}><img src="https://www.google.com/favicon.ico" alt="G" /> Continue with Google</button>
          <p className="signup-text">Already have an account? <b onClick={()=>setPage('login')}>Login</b></p>
          <p className="guest-text" onClick={()=>setPage('shop')}>Continue as Guest →</p>
        </div>
      </div>
    </div>
  );
}
export default Signup;