import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Shop from './components/Shop';
import About from './components/About';
import './App.css';

function App() {
  const [page, setPage] = useState(() => {
    try { return localStorage.getItem('hashim_page') || 'login'; }
    catch { return 'login'; }
  });
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem('hashim_user');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });

  useEffect(() => { localStorage.setItem('hashim_page', page); }, [page]);
  useEffect(() => {
    if (user) localStorage.setItem('hashim_user', JSON.stringify(user));
    else localStorage.removeItem('hashim_user');
  }, [user]);

  const handleLogout = () => { setUser(null); setPage('login'); };

  if (page === 'login') return <Login setPage={setPage} setUser={setUser} />;
  if (page === 'signup') return <Signup setPage={setPage} setUser={setUser} />;
  if (page === 'about') return <About setPage={setPage} />;
  return <Shop setPage={setPage} user={user} onLogout={handleLogout} />;
}
export default App;