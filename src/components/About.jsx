import React from 'react';
import './About.css';
function About({ setPage }) {
  return (
    <div className="shop-about">
      <div className="topbar"><b>⌚ HASHIM <span>WATCHES</span></b><button onClick={()=>setPage('shop')}>← Back to Shop</button></div>
      <div className="hero"><span className="badge">✨ PREMIUM COLLECTION 2026</span><h1>About Hashim <span>Watches</span></h1><p>Hashim Watches - Peshawar ke sab se sasta aur original watches ka store hai. 100% Original • 1 Year Warranty • Free Delivery • Cash on Delivery</p><div className="hero-btns"><button className="btn-yellow" onClick={()=>setPage('shop')}>Shop Now →</button><button className="btn-white">📞 0300-1234567</button></div></div>
      <div className="stats"><div><b>10,000+</b><span>Happy Customers</span></div><div><b>500+</b><span>Premium Watches</span></div><div><b>4.9 ⭐</b><span>Customer Rating</span></div></div>
      <div className="story"><div className="story-img">⌚</div><div className="story-text"><h2>Our Story</h2><p>Hum ne Peshawar se shuru kiya - ek chota sa shop, ek bara sapna. Aaj 10,000+ khush customers hum par trust karte hain.</p><div>✅ 100% Original Watches</div><div>✅ 1 Year Warranty</div><div>✅ Cash on Delivery</div></div></div>
      <h2 className="title">Why Choose Us?</h2>
      <div className="grid"><div className="why-card"><div className="icon">💎</div><h3>100% Original</h3><p>Har watch original hai, copy nahi.</p></div><div className="why-card"><div className="icon">🚚</div><h3>Fast Delivery</h3><p>Peshawar me 1-2 din me delivery.</p></div><div className="why-card"><div className="icon">🛡️</div><h3>1 Year Warranty</h3><p>Har watch par warranty milti hai.</p></div><div className="why-card"><div className="icon">💰</div><h3>Best Price</h3><p>Peshawar me sab se sasta rate.</p></div></div>
      <div className="review"><div className="stars">⭐⭐⭐⭐⭐</div><p>"Best watches in Peshawar! Original watch, best price, fast delivery. Highly recommended!"</p><b>- Ahmed Khan, Peshawar</b></div>
      <div className="footer"><h2>Visit Us Today!</h2><p>📍 Main Bazaar, Peshawar | 📞 0300-1234567</p><p>© 2026 Hashim Watches</p></div>
    </div>
  );
}
export default About;