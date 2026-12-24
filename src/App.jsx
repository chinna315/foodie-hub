import { useState } from "react";
import "./App.css";

const foods = [
  { id: 1, name: "Pizza", price: 199, image: "https://images.unsplash.com/photo- pizza" },
  { id: 2, name: "Burger", price: 129, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
  { id: 3, name: "Biryani", price: 249, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c" },
  { id: 4, name: "French Fries", price: 99, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },
  { id: 5, name: "Sandwich", price: 149, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af" },
  { id: 6, name: "Pasta", price: 179, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601" }
];

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const signup = (e) => {
    e.preventDefault();
    localStorage.setItem("foodieUser", JSON.stringify({
      name, email, password
    }));
    setMessage("Signup successful! Please Login.");
    setPage("login");
  };

  const login = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("foodieUser") || "null");

    if (user && user.email === email && user.password === password) {
      setMessage("Login successful! Welcome " + user.name);
    } else {
      setMessage("Invalid email or password. Please Signup first.");
    }
  };

  return (
    <div>
      <header className="navbar">
        <h2>🍽️ Foodie Hub</h2>
        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("menu")}>Menu</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
          <button onClick={() => setPage("cart")}>🛒 Cart ({cart.length})</button>
          <button onClick={() => { setPage("login"); setMessage(""); }}>Login</button>
          <button onClick={() => { setPage("signup"); setMessage(""); }}>Signup</button>
        </nav>
      </header>

      {page === "home" && (
        <>
          <section className="hero">
            <h1>Welcome to Foodie Hub</h1>
            <p>Delicious food, delivered with love!</p>
            <button onClick={() => setPage("menu")}>Explore Menu</button>
          </section>
          <FoodMenu addToCart={addToCart} />
          <About />
        </>
      )}

      {page === "menu" && <FoodMenu addToCart={addToCart} />}

      {page === "cart" && (
        <section className="content">
          <h1>🛒 Your Cart</h1>
          {cart.length === 0 ? <p>Your cart is empty.</p> :
            cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>{item.name} - ₹{item.price}</span>
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </div>
            ))
          }
          <h2>Total Amount: ₹{total}</h2>
        </section>
      )}

      {page === "login" && (
        <section className="auth-box">
          <h1>Login</h1>
          <form onSubmit={login}>
            <input type="email" placeholder="Enter Email"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Enter Password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Login</button>
          </form>
          <p>Don't have an account?
            <button className="link-btn" onClick={() => { setPage("signup"); setMessage(""); }}>Signup</button>
          </p>
          <p>{message}</p>
        </section>
      )}

      {page === "signup" && (
        <section className="auth-box">
          <h1>Create Account</h1>
          <form onSubmit={signup}>
            <input type="text" placeholder="Enter Name"
              value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="email" placeholder="Enter Email"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Create Password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Signup</button>
          </form>
          <p>Already have an account?
            <button className="link-btn" onClick={() => { setPage("login"); setMessage(""); }}>Login</button>
          </p>
          <p>{message}</p>
        </section>
      )}

      {page === "about" && <About />}

      {page === "contact" && (
        <section className="content">
          <h1>Contact Us</h1>
          <p>Welcome to Foodie Hub. Thank you for visiting us!</p>
        </section>
      )}

      <footer>
        <h2>Foodie Hub</h2>
        <p>Delicious food, delivered with love!</p>
        <p>© 2026 Foodie Hub. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

function FoodMenu({ addToCart }) {
  return (
    <section className="content">
      <h1>Our Popular Foods</h1>
      <p>Choose your favourite food</p>
      <div className="food-grid">
        {foods.map((food) => (
          <div className="food-card" key={food.id}>
            <img
              src={food.image}
              alt={food.name}
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x400?text=Food";
              }}
            />
            <h2>{food.name}</h2>
            <p>Delicious {food.name}</p>
            <h3>₹{food.price}</h3>
            <button onClick={() => addToCart(food)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="content">
      <h1>About Foodie Hub</h1>
      <p>
        Foodie Hub is a food ordering website where customers can
        explore delicious food items and add their favourite foods
        to the cart.
      </p>
    </section>
  );
}

export default App;