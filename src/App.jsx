import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // 1. Import the Toaster

// Layout & Context
import Layout from './components/Layout';
import { CartProvider } from './context/CartContext';

// Pages
import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage'; // Full list page
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
      <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          {/* Wrap everything in Layout so Navbar/Footer stay visible */}
          <Route path="/" element={<Layout />}>
            
            {/* 1. Home Page (The Landing Page) */}
            <Route index element={<Home />} />

            {/* 2. All Products Page (Search & Filter) */}
            <Route path="products" element={<ProductsPage />} />

            {/* 3. Dynamic Product Detail Page */}
            {/* IMPORTANT: The ":id" allows useParams to work */}
            <Route path="product/:id" element={<ProductDetail />} />

            {/* 4. Shopping Cart Page */}
            <Route path="cart" element={<Cart />} />
            
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;