import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("foodieCart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const foods = [
    {
      id: 1,
      name: "Pizza",
      description: "Delicious cheesy pizza",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Burger",
      description: "Fresh and tasty burger",
      price: 129,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Biryani",
      description: "Special delicious biryani",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "French Fries",
      description: "Crispy golden french fries",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Sandwich",
      description: "Fresh vegetable sandwich",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "Pasta",
      description: "Creamy and delicious pasta",
      price: 179,
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&auto=format&fit=crop"
    }
  ];

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
  }, [cart]);

  // Add food to cart
  const addToCart = (food) => {
    setCart((previousCart) => [...previousCart, food]);
  };

  // Remove food from cart
  const removeFromCart = (index) => {
    setCart((previousCart) =>
      previousCart.filter((_, i) => i !== index)
    );
  };

  // Calculate total amount
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>🍽️ Foodie Hub</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#cart">🛒 Cart ({cart.length})</a>
        </div>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">
        <h1>Welcome to Foodie Hub</h1>
        <p>Delicious food, delivered with love!</p>
        <a href="#menu" className="hero-btn">
          Explore Menu
        </a>
      </section>

      {/* Food Menu */}
      <section className="menu" id="menu">
        <h2>Our Popular Foods</h2>
        <p className="subtitle">
          Choose your favourite food
        </p>

        <div className="food-list">
          {foods.map((food) => (
            <div className="food-card" key={food.id}>
              <img
                src={food.image}
                alt={food.name}
                className="food-image"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="food-info">
                <h3>{food.name}</h3>
                <p>{food.description}</p>
                <h4>₹{food.price}</h4>

                <button
                  className="add-btn"
                  onClick={() => addToCart(food)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Section */}
      <section className="cart-section" id="cart">
        <h2>🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>
                  {item.name} - ₹{item.price}
                </span>

                <button
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            ))}

            <h3>Total Amount: ₹{total}</h3>
          </>
        )}
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Foodie Hub</h2>

        <p>
          Foodie Hub is a food ordering website where
          customers can explore delicious food items
          and add their favourite foods to the cart.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact">
        <h3>Foodie Hub</h3>
        <p>Delicious food, delivered with love!</p>
        <p>© 2026 Foodie Hub. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;