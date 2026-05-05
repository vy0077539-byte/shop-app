const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>ShopPro</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <style>
      body {
        margin: 0;
        font-family: 'Segoe UI', sans-serif;
        background: #f9fafb;
      }

      /* Navbar */
      .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 30px;
        background: white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      }

      .logo {
        font-size: 20px;
        font-weight: bold;
        color: #2563eb;
      }

      .cart {
        background: #2563eb;
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
      }

      /* Hero */
      .hero {
        background: linear-gradient(to right, #2563eb, #6366f1);
        color: white;
        padding: 50px;
        text-align: center;
      }

      /* Container */
      .container {
        padding: 30px;
      }

      /* Grid */
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 20px;
      }

      /* Card */
      .card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        text-align: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        transition: 0.3s;
      }

      .card:hover {
        transform: translateY(-5px);
      }

      .price {
        font-size: 18px;
        font-weight: bold;
        color: #16a34a;
      }

      .btn {
        margin-top: 10px;
        background: #2563eb;
        color: white;
        border: none;
        padding: 10px;
        border-radius: 6px;
        cursor: pointer;
      }

      /* Footer */
      .footer {
        text-align: center;
        padding: 20px;
        background: #111827;
        color: white;
        margin-top: 30px;
      }
    </style>

  </head>

  <body>

    <!-- Navbar -->
    <div class="navbar">
      <div class="logo">🛒 ShopPro</div>
      <div class="cart">Cart: <span id="count">0</span></div>
    </div>

    <!-- Hero -->
    <div class="hero">
      <h1>Premium Gadgets Store</h1>
      <p>Fast. Reliable. Affordable.</p>
    </div>

    <!-- Products -->
    <div class="container">
      <div class="grid">

        <div class="card">
          <h2>🎧 Headphones</h2>
          <p class="price">₹1999</p>
          <button class="btn" onclick="addToCart()">Add to Cart</button>
        </div>

        <div class="card">
          <h2>⌚ Smart Watch</h2>
          <p class="price">₹2999</p>
          <button class="btn" onclick="addToCart()">Add to Cart</button>
        </div>

        <div class="card">
          <h2>🔊 Speaker</h2>
          <p class="price">₹999</p>
          <button class="btn" onclick="addToCart()">Add to Cart</button>
        </div>

        <div class="card">
          <h2>⌨️ Keyboard</h2>
          <p class="price">₹1499</p>
          <button class="btn" onclick="addToCart()">Add to Cart</button>
        </div>

      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      © 2026 ShopPro | DevOps Mini Project
    </div>

    <!-- JS -->
    <script>
      let count = 0;
      function addToCart() {
        count++;
        document.getElementById("count").innerText = count;
      }
    </script>

  </body>
  </html>
  `);
});

app.listen(PORT, () => {
  console.log("Server running on port 3000");
});