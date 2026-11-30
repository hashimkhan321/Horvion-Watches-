import React, { useState } from 'react';
import './Shop.css';

function Shop({ setPage, user, onLogout }) {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const [selected, setSelected] = useState(null);
  const [isCartOrder, setIsCartOrder] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [form, setForm] = useState({ name:'', phone:'', city:'Peshawar', address:'', payment:'Cash on Delivery', note:'' });

  const watches = [
    { id:1, name:'Zenith Defy Skeleton Black Rose Gold', price:34999, old:49999, cat:'Premium', img:'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80', desc:'Black Ceramic Body, Rose Gold Skeleton Dial, Automatic, 1 Year Warranty', tag:'PREMIUM' },
    { id:2, name:'TAG Heuer Carrera Green Dial', price:29999, old:41999, cat:'Premium', img:'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80', desc:'Green Sunray Dial, Silver Steel Bracelet, Chronograph, Swiss Movement', tag:'NEW' },
    { id:3, name:'Tudor Black Bay Chrono Tiffany Blue', price:32999, old:45999, cat:'Premium', img:'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80', desc:'Tiffany Blue Dial, Steel Bracelet, Chronograph, 200M Water Resistant', tag:'TRENDING' },
    { id:4, name:'Black Gold Chronograph Steel', price:27999, old:38999, cat:'Premium', img:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80', desc:'Black Dial, Gold Markers, Silver Steel Chain, Chronograph, Premium Look', tag:'HOT' },
    { id:5, name:'Patek Philippe Green Leather Classic', price:38999, old:52999, cat:'Premium', img:'https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800&q=80', desc:'Green Dial, Green Leather Strap, Silver Case, Luxury Dress Watch', tag:'LUXURY' },
    { id:6, name:'Heritage Brown Leather', price:9999, old:13999, cat:'Classic', img:'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80', desc:'Brown Leather Strap, Classic Dial, Perfect For Shalwar Kameez', tag:'' },
  ];

  const filtered = filter==='All' ? watches : watches.filter(w=>w.cat===filter);
  const addToCart = (w) => {
    const f = cart.find(i=>i.id===w.id);
    setCart(f ? cart.map(i=>i.id===w.id?{...i,qty:i.qty+1}:i) : [...cart,{...w,qty:1}]);
    setShowCart(true);
  };
  const removeFromCart = (id) => setCart(cart.filter(i=>i.id!==id));
  const changeQty = (id,d) => setCart(cart.map(i=> i.id===id ? {...i, qty: Math.max(1,i.qty+d)} : i));
  const cartCount = cart.reduce((s,i)=>s+i.qty,0);
  const cartTotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const getDelivery = (amount) => amount > 20000 ? 0 : 300;
  const delivery = getDelivery(cartTotal);
  const grandTotal = cartTotal + delivery;

  const handleChange = (e) => setForm({...form,[e.target.name]:e.target.value});
  const placeOrder = (e) => {
    e.preventDefault();
    if(!form.name || !form.phone || !form.address){ alert('Please fill Name, Phone and Address!'); return; }
    setOrderDone(true); setCart([]);
  };
  const closeAll = () => { setSelected(null); setShowCart(false); setOrderDone(false); setIsCartOrder(false); setForm({name:'',phone:'',city:'Peshawar',address:'',payment:'Cash on Delivery',note:''}); };
  const buyNow = (w) => { setIsCartOrder(false); setSelected(w); };
  const checkoutFromCart = () => {
    if(cart.length===0) return;
    setShowCart(false); setIsCartOrder(true);
    setSelected({ name:`${cartCount} Items in Cart`, price:cartTotal, img:cart[0].img, cat:'Cart Order' });
  };

  const checkoutPrice = selected ? selected.price : 0;
  const checkoutDelivery = getDelivery(checkoutPrice);
  const checkoutTotal = checkoutPrice + checkoutDelivery;

  return (
    <div className="watch-shop">
      <div className="watch-topbar">
        <b>⌚ Horvion <span>WATCHES</span></b>
        <div className="top-right">
          <span style={{fontSize:'13px'}}>{user?.email || user?.name || 'Guest'}</span>
          <button className="cart-btn" onClick={()=>setShowCart(true)}>🛒 Cart: {cartCount} {cartCount>0 && <span className="cart-dot">{cartCount}</span>}</button>
          <button className="about-btn" onClick={()=>setPage('about')}>About Us</button>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </div>
      <div className="watch-hero"><span className="hero-badge">✨ PREMIUM COLLECTION 2026</span><h1>Premium Watches <br /><span>For Premium People</span></h1><p>100% Original • Best Price in Peshawar • Free Delivery Over Rs. 20,000 • 1 Year Warranty</p></div>
      <div className="filter-bar">{['All','Premium','Classic'].map(c=>(<button key={c} className={filter===c?'filter-active':'filter-btn'} onClick={()=>setFilter(c)}>{c}</button>))}</div>
      <h2>Our Premium Collection</h2>
      {filtered.length===0 ? <p style={{textAlign:'center',padding:'30px',color:'#888'}}>No watches in this category yet.</p> : (
      <div className="watch-grid">{filtered.map(w=>(
        <div className="watch-card" key={w.id}>
          {w.tag && <span className="tag">{w.tag}</span>}
          <img src={w.img} alt={w.name} className="watch-photo" />
          <div className="watch-cat">{w.cat} • ⭐ 4.9</div><h3>{w.name}</h3><p className="watch-desc">{w.desc}</p>
          <div><b className="price">Rs. {w.price.toLocaleString()}</b> <span className="old-price">Rs. {w.old.toLocaleString()}</span></div>
          <div className="save">You Save Rs. {(w.old-w.price).toLocaleString()} 🔥</div>
          <div className="card-btns"><button className="add-btn" onClick={()=>addToCart(w)}>🛒 Add To Cart</button><button className="buy-btn" onClick={()=>buyNow(w)}>Buy Now</button></div>
        </div>))}
      </div>)}

      {showCart && (
        <div className="modal-overlay" onClick={()=>setShowCart(false)}>
          <div className="cart-drawer" onClick={e=>e.stopPropagation()}>
            <div className="cart-head"><h2>🛒 Your Cart ({cartCount})</h2><button className="close-x" onClick={()=>setShowCart(false)}>✕</button></div>
            {cart.length===0 ? <div className="empty-cart"><p style={{fontSize:'50px'}}>🛒</p><p>Cart is empty!</p><button className="place-order-btn" onClick={()=>setShowCart(false)}>Continue Shopping</button></div> : <>
              <div className="cart-list">{cart.map(item=>(
                <div className="cart-item" key={item.id}><img src={item.img} alt={item.name} /><div className="cart-item-info"><b>{item.name}</b><p>Rs. {item.price.toLocaleString()}</p><div className="qty-box"><button onClick={()=>changeQty(item.id,-1)}>-</button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)}>+</button></div></div><div className="cart-item-right"><b>Rs. {(item.price*item.qty).toLocaleString()}</b><button className="remove-btn" onClick={()=>removeFromCart(item.id)}>🗑️ Remove</button></div></div>))}
              </div>
              <div className="bill"><div><span>Subtotal</span><b>Rs. {cartTotal.toLocaleString()}</b></div><div><span>Delivery {cartTotal>20000?'(FREE)':''}</span><b>Rs. {delivery}</b></div><div className="bill-total"><span>Total</span><b>Rs. {grandTotal.toLocaleString()}</b></div></div>
              <button className="place-order-btn" onClick={checkoutFromCart}>✅ Checkout - Rs. {grandTotal.toLocaleString()}</button>
              <button className="continue-btn" onClick={()=>setShowCart(false)}>Continue Shopping</button>
            </>}
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="checkout-box" onClick={e=>e.stopPropagation()}>
            {!orderDone ? <>
              <button className="close-x" onClick={closeAll}>✕</button><h2>🛍️ Checkout</h2><p className="checkout-sub">Fill your details to complete order</p>
              <div className="order-summary"><img src={selected.img} alt={selected.name} /><div><b>{selected.name}</b><p>Rs. {selected.price.toLocaleString()} <span>• {selected.cat}</span></p><small>✅ In Stock • 1 Year Warranty</small></div></div>
              <form onSubmit={placeOrder} className="checkout-form">
                <label>Full Name *</label><input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Hashim Khan" required />
                <label>Phone Number *</label><input name="phone" value={form.phone} onChange={handleChange} placeholder="03xx-xxxxxxx" required />
                <div className="form-row"><div><label>City *</label><select name="city" value={form.city} onChange={handleChange}><option>Peshawar</option><option>Islamabad</option><option>Lahore</option><option>Karachi</option><option>Rawalpindi</option><option>Quetta</option><option>Other</option></select></div><div><label>Payment *</label><select name="payment" value={form.payment} onChange={handleChange}><option>Cash on Delivery</option><option>JazzCash</option><option>Easypaisa</option><option>Bank Transfer</option></select></div></div>
                <label>Complete Address *</label><textarea name="address" value={form.address} onChange={handleChange} placeholder="House, Street, Area, Peshawar" rows="2" required />
                <label>Order Note (Optional)</label><input name="note" value={form.note} onChange={handleChange} placeholder="e.g. Gift packing please" />
                <div className="bill"><div><span>Subtotal</span><b>Rs. {checkoutPrice.toLocaleString()}</b></div><div><span>Delivery</span><b>Rs. {checkoutDelivery}</b></div><div className="bill-total"><span>Total to Pay</span><b>Rs. {checkoutTotal.toLocaleString()}</b></div></div>
                <button type="submit" className="place-order-btn">✅ Place Order - Rs. {checkoutTotal.toLocaleString()}</button>
                <p className="secure">🔒 100% Secure • Cash on Delivery Available • Easy Return</p>
              </form>
            </> : <div className="success-box"><div className="success-icon">✅</div><h2>Order Confirmed!</h2><p>Thank you, <b>{form.name}</b>!</p><p>Your order for <b>{selected.name}</b> has been received.</p><div className="success-details"><p>📞 <b>{form.phone}</b></p><p>📍 {form.address}, {form.city}</p><p>💳 Payment: {form.payment}</p><p>💰 Total: <b>Rs. {checkoutTotal.toLocaleString()}</b></p><p>📦 Delivery in 1-2 Days</p><p>Order ID: <b>HW-{Math.floor(1000+Math.random()*9000)}</b></p></div><button className="place-order-btn" onClick={closeAll}>Continue Shopping</button></div>}
          </div>
        </div>
      )}
      <div className="watch-footer"><h2>Visit Us Today!</h2><p>📍 Main Bazaar, Peshawar | 📞 0300-1234567</p> <p> 📧 @Atifkhan@gmail.com</p> </div>
    </div>
  );
}
export default Shop;