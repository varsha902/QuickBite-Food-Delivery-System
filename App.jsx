
import { useState } from "react";
import "./App.css";

const restaurants = [
  { id: 1, name: "Spice Garden", type: "South Indian", rating: "4.8", time: "20-30 min", emoji: "🍛", color: "#fff0d9", foods: [{ name: "Veg Biryani", price: 150, emoji: "🍚" }, { name: "Paneer Butter Masala", price: 190, emoji: "🥘" }, { name: "Masala Dosa", price: 80, emoji: "🥞" }] },
  { id: 2, name: "Pizza Palace", type: "Italian & Pizza", rating: "4.7", time: "25-35 min", emoji: "🍕", color: "#ffe6df", foods: [{ name: "Margherita Pizza", price: 199, emoji: "🍕" }, { name: "Farmhouse Pizza", price: 279, emoji: "🍕" }, { name: "Garlic Bread", price: 99, emoji: "🥖" }] },
  { id: 3, name: "Burger Hub", type: "Burgers & Fast Food", rating: "4.6", time: "15-25 min", emoji: "🍔", color: "#fff2c9", foods: [{ name: "Classic Burger", price: 120, emoji: "🍔" }, { name: "Cheese Burger", price: 160, emoji: "🍔" }, { name: "French Fries", price: 90, emoji: "🍟" }] },
  { id: 4, name: "Sweet Treats", type: "Desserts & Drinks", rating: "4.9", time: "15-20 min", emoji: "🧁", color: "#fce4f1", foods: [{ name: "Chocolate Cake", price: 130, emoji: "🍰" }, { name: "Ice Cream", price: 90, emoji: "🍨" }, { name: "Cold Coffee", price: 110, emoji: "🥤" }] }
];

function App() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orders, setOrders] = useState([]);

  const addToCart = (food, restaurant) => {
    setCart(old => {
      const found = old.find(item => item.name === food.name);
      if (found) return old.map(item => item.name === food.name ? { ...item, qty: item.qty + 1 } : item);
      return [...old, { ...food, restaurant, qty: 1 }];
    });
  };

  const changeQty = (name, amount) => {
    setCart(old => old.map(item => item.name === name ? { ...item, qty: item.qty + amount } : item).filter(item => item.qty > 0));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const filteredRestaurants = restaurants.filter((r) =>
  r.name.toLowerCase().includes(search.toLowerCase()) ||
  r.type.toLowerCase().includes(search.toLowerCase()) ||
  r.foods.some(food =>
    food.name.toLowerCase().includes(search.toLowerCase())
  )
);
  const goHome = () => { setPage("home"); setSelected(null); };

  const placeOrder = () => {
    if (!customer.trim() || !address.trim() || cart.length === 0) return;
    const newOrder = { id: Date.now(), items: cart, total, customer, address };
    setOrders(old => [newOrder, ...old]);
    setCart([]);
    setOrderPlaced(true);
    setPage("success");
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo" onClick={goHome}>🍴 Quick<span>Bite</span></div>
        <nav>
          <button onClick={goHome}>Home</button>
          <button onClick={() => { setSelected(null); setPage("restaurants"); }}>Restaurants</button>
          <button onClick={() => setPage("orders")}>My Orders</button>
          <button className="cart-button" onClick={() => setPage("cart")}>🛒 Cart ({cart.reduce((s, i) => s + i.qty, 0)})</button>
        </nav>
      </header>

      <main>
        {page === "home" && (
          <>
            <section className="hero">
              <div className="search-box">
  <input
    type="text"
    placeholder="Search restaurants..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
  <button onClick={() => setPage("restaurants")}>🔍 Search</button>
</div>
              <div className="hero-content">
                <p className="eyebrow">GOOD FOOD. GOOD MOOD.</p>
                <h1>Cravings delivered<br /><span>fast & fresh.</span></h1>
                <p>Discover delicious food from your favourite restaurants and get it delivered to your door.</p>
                <button className="primary" onClick={() => setPage("restaurants")}>Explore Restaurants →</button>
              </div>
              <div className="hero-food">🍕</div>
              <div className="floating">✨ Fresh & tasty</div>
            </section>
            <section className="section">
              <div className="section-heading"><div><p className="eyebrow">EXPLORE</p><h2>What are you craving?</h2></div></div>
              <div className="categories">
                {["🍕 Pizza", "🍔 Burgers", "🍛 Biryani", "🍰 Desserts"].map(c => <button key={c} onClick={() => setPage("restaurants")}>{c}</button>)}
              </div>
            </section>
            <section className="section">
              <p className="eyebrow">HANDPICKED FOR YOU</p><h2>Popular Restaurants</h2>
              <div className="restaurant-grid">
                {filteredRestaurants.map(r => <RestaurantCard key={r.id} r={r} onClick={() => { setSelected(r); setPage("menu"); }} />)}
              </div>
            </section>
          </>
        )}

        {page === "restaurants" && (
          <section className="section page-section">
            <p className="eyebrow">DISCOVER GREAT FOOD</p><h1>All Restaurants</h1>
            <div className="restaurant-grid">{filteredRestaurants.map(r => <RestaurantCard key={r.id} r={r} onClick={() => { setSelected(r); setPage("menu"); }} />)}</div>
          </section>
        )}

        {page === "menu" && selected && (
          <section className="section page-section">
            <button className="back" onClick={() => setPage("restaurants")}>← Back to restaurants</button>
            <div className="menu-banner"><span>{selected.emoji}</span><div><p className="eyebrow">{selected.type}</p><h1>{selected.name}</h1><p>⭐ {selected.rating} · {selected.time}</p></div></div>
            <h2>Our Menu</h2>
            <div className="food-list">
              {selected.foods.map(food => <div className="food-row" key={food.name}><div className="food-emoji">{food.emoji}</div><div className="food-info"><h3>{food.name}</h3><b>₹{food.price}</b></div><button className="add-button" onClick={() => addToCart(food, selected.name)}>+ ADD</button></div>)}
            </div>
            <button className="primary" onClick={() => setPage("cart")}>View Cart →</button>
          </section>
        )}

        {page === "cart" && (
          <section className="section page-section narrow">
            <p className="eyebrow">YOUR SELECTION</p><h1>My Cart 🛒</h1>
            {cart.length === 0 ? <div className="empty"><span>🛍️</span><h2>Your cart is empty</h2><p>Add some delicious food to get started.</p><button className="primary" onClick={() => setPage("restaurants")}>Browse Restaurants</button></div> :
              <>
                {cart.map(item => <div className="cart-row" key={item.name}><div><h3>{item.emoji} {item.name}</h3><small>{item.restaurant} · ₹{item.price}</small></div><div className="quantity"><button onClick={() => changeQty(item.name, -1)}>−</button><b>{item.qty}</b><button onClick={() => changeQty(item.name, 1)}>+</button></div></div>)}
                <div className="total"><span>Total Amount</span><strong>₹{total}</strong></div>
                <button className="primary full" onClick={() => setPage("checkout")}>Proceed to Checkout →</button>
              </>}
          </section>
        )}

        {page === "checkout" && (
          <section className="section page-section narrow">
            <p className="eyebrow">ALMOST THERE</p><h1>Checkout</h1>
            <div className="checkout-card">
              <label>Your Name</label><input value={customer} onChange={e => setCustomer(e.target.value)} placeholder="Enter your name" />
              <label>Delivery Address</label><textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter your full address" />
              <div className="total"><span>Order Total</span><strong>₹{total}</strong></div>
              <p className="demo-note">🔒 Demo payment only — no real money will be charged.</p>
              <button className="primary full" onClick={placeOrder}>Place Order & Pay ₹{total}</button>
            </div>
          </section>
        )}

        {page === "success" && (
          <section className="section page-section narrow success">
            <div className="success-icon">✓</div><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you, {customer}!</h1>
            <p>Your delicious food is being prepared. Your demo order has been placed successfully.</p>
            <div className="tracking"><div className="track-step active">✓<span>Order placed</span></div><div className="track-line"></div><div className="track-step active">🍳<span>Preparing</span></div><div className="track-line"></div><div className="track-step">🛵<span>On the way</span></div><div className="track-line"></div><div className="track-step">🏠<span>Delivered</span></div></div>
            <button className="primary" onClick={() => setPage("orders")}>Track My Order</button>
            <button className="back" onClick={goHome}>Continue Shopping</button>
          </section>
        )}

        {page === "orders" && (
          <section className="section page-section narrow">
            <p className="eyebrow">YOUR FOOD JOURNEY</p><h1>My Orders</h1>
            {orders.length === 0 ? <div className="empty"><span>📦</span><h2>No orders yet</h2><p>Your orders will appear here.</p><button className="primary" onClick={() => setPage("restaurants")}>Explore Restaurants</button></div> :
              orders.map(order => <div className="order-card" key={order.id}><h3>Order #{String(order.id).slice(-6)}</h3><p>{order.items.map(i => `${i.name} × ${i.qty}`).join(", ")}</p><strong>₹{order.total}</strong><p className="order-status">● Order confirmed · Demo tracking</p></div>)}
          </section>
        )}
      </main>
      <footer>🍴 QuickBite <span>Made with ❤️ for food lovers</span><small>© 2026 QuickBite · Demo project</small></footer>
    </div>
  );
}

function RestaurantCard({ r, onClick }) {
  return <div className="restaurant-card" onClick={onClick}><div className="restaurant-art" style={{ background: r.color }}><span>{r.emoji}</span><small>POPULAR</small></div><div className="restaurant-details"><h3>{r.name}</h3><p>{r.type}</p><div className="restaurant-meta"><span>⭐ {r.rating}</span><span>🕒 {r.time}</span></div></div></div>;
}

export default App;
