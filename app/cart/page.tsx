// app/cart/page.tsx
'use client';

import { useState, useEffect } from 'react';

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  // Example of how you might store cart in local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const handleCheckout = async () => {
    // Summarize cart
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const products = cart.map((item) => ({
      productId: item._id,
      quantity: item.quantity,
    }));

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ products, totalAmount }),
    });

    if (res.ok) {
      alert('Order placed successfully!');
      // Clear cart
      setCart([]);
      localStorage.removeItem('cart');
    } else {
      alert('Order failed');
    }
  };

  return (
    <main>
      <h1>Your Cart</h1>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      {cart.map((item) => (
        <div key={item._id}>
          <p>Product: {item.name}</p>
          <p>Price: {item.price}</p>
          <p>Quantity: {item.quantity}</p>
        </div>
      ))}
      <button onClick={handleCheckout}>Checkout</button>
    </main>
  );
}
