import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [places, setPlaces] = useState([]);
  const [menu, setMenu] = useState([]);
  const [userName, setUserName] = useState('');
  const [selectedPlace, setSelectedPlace] = useState('');
  const [cart, setCart] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/places').then(res => res.json()).then(setPlaces);
    fetch('http://localhost:5000/api/menu').then(res => res.json()).then(setMenu);
  }, []);

  const submitOrder = async () => {
    if (!userName || !selectedPlace || cart.length === 0) {
      alert('تکایە ناو، لق، و لانی کەم یەک داواکاری دیاری بکە!');
      return;
    }
    
    setIsSubmitting(true);
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    
    const response = await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, placeId: selectedPlace, items: cart, total })
    });

    if (response.ok) {
      setIsSubmitting(false);
      setOrderSuccess(true);
      setCart([]); 
      setUserName('');
      setTimeout(() => setOrderSuccess(false), 4000); // پۆپ ئەپەکە دوای ٤ چرکە لادەچێت
    }
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <div className="coffee-container">
      {orderSuccess && (
        <div className="success-modal animate-pop">
          <h2>🎉 داواکارییەکەت بە سەرکەوتوویی گەیشت!</h2>
          <p>لە ماوەیەکی کورتدا ئامادە دەبێت.</p>
        </div>
      )}

      <header className="hero-section">
        <div className="hero-content animate-fade-down">
          <h1>کافێی <span className="highlight">دۆکەر</span></h1>
          <p>باشترین تامی قاوە لە شارەکەتدا تاقی بکەرەوە</p>
        </div>
      </header>

      <main className="main-content">
        <section className="booking-info animate-fade-up">
          <input 
            type="text" 
            placeholder="ناوی بەڕێزت بنووسە..." 
            value={userName} 
            onChange={e => setUserName(e.target.value)} 
            className="input-field"
          />
          <select value={selectedPlace} onChange={e => setSelectedPlace(e.target.value)} className="input-field">
            <option value="">-- لقێک هەڵبژێرە بۆ وەرگرتن --</option>
            {places.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </section>

        <div className="layout-grid">
          <section className="menu-section">
            <h2 className="section-title">مێنیوی قاوەکان</h2>
            <div className="menu-grid">
              {menu.map((item, index) => (
                <div className="menu-card animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }} key={item.id}>
                  <img src={item.img} alt={item.name} className="menu-img" />
                  <div className="menu-info">
                    <h3>{item.name}</h3>
                    <p className="desc">{item.desc}</p>
                    <div className="card-bottom">
                      <span className="price">${item.price.toFixed(2)}</span>
                      <button className="add-btn" onClick={() => setCart([...cart, item])}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="cart-section animate-fade-left">
            <div className="cart-card">
              <h2>سەبەتەی کڕین <span className="badge">{cart.length}</span></h2>
              {cart.length === 0 ? (
                <p className="empty-cart">سەبەتەکەت بەتاڵە ☕</p>
              ) : (
                <>
                  <ul className="cart-list">
                    {cart.map((item, index) => (
                      <li key={index} className="cart-item animate-slide-in">
                        <span>{item.name}</span>
                        <div className="cart-item-right">
                          <span className="cart-price">${item.price.toFixed(2)}</span>
                          <button className="remove-btn" onClick={() => removeFromCart(index)}>×</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-total">
                    <span>کۆی گشتی:</span>
                    <span>${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
                  </div>
                  <button 
                    className={`submit-btn ${isSubmitting ? 'loading' : ''}`} 
                    onClick={submitOrder} 
                    disabled={isSubmitting || cart.length === 0}
                  >
                    {isSubmitting ? 'لە ناردندایە...' : 'پەسەندکردنی داواکاری'}
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;