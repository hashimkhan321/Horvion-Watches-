import React, { useState } from 'react';
import './Login.css';

function Login({ setPage, setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return setError('Please enter a valid email address');
    if (password.length < 6) return setError('Password must be at least 6 characters');
    setError(''); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (setUser) setUser({ email });
      setPage('shop');
    }, 700);
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-logo">⌚ HASHIM <span>WATCHES</span></div>
        <h1>Premium Watches<br />For Premium People.</h1>
        <p>100% Original • Best Price in Peshawar • 1 Year Warranty • Free Delivery</p>
        <div className="login-stats">
          <div><b>10,000+</b><span>Happy Customers</span></div>
          <div><b>500+</b><span>Premium Watches</span></div>
          <div><b>4.9 ⭐</b><span>Customer Rating</span></div>
        </div>
        <div className="login-badge">✨ NEW COLLECTION 2026 IS LIVE</div>
      </div>
      <div className="login-right">
        <div className="login-card">
          <h2>Welcome</h2>
          <p className="login-sub">Login to your account to continue shopping</p>
          {error && <div className="login-error">⚠️ {error}</div>}
          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <div className="input-box"><span>✉️</span><input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
            <label>Password</label>
            <div className="input-box"><span>🔒</span><input type={showPass?'text':'password'} placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} required /><button type="button" className="eye-btn" onClick={()=>setShowPass(!showPass)}>{showPass?'🙈':'👁️'}</button></div>
            <div className="login-options">
              <label className="remember"><input type="checkbox" defaultChecked /> Remember me</label>
              <button type="button" className="forgot">Forgot Password?</button>
            </div>
            <button type="submit" className="login-btn" disabled={loading}>{loading?'Logging in...':'Login →'}</button>
          </form>
          <div className="divider"><span>or</span></div>
          <button className="google-btn" onClick={()=>setPage('shop')}><img src="https://www.google.com/favicon.ico" alt="G" /> Continue with Google</button>
          <p className="signup-text">Don't have an account? <b onClick={()=>setPage('signup')}>Create Account</b></p>
          <p className="guest-text" onClick={()=>setPage('shop')}>Continue as Guest →</p>
        </div>
        <p className="login-footer">© 2026 Hashim Watches • Peshawar • Secure Login 🔒</p>
      </div>
    </div>
  );
}
export default Login;