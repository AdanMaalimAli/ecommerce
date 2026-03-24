import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // 1. Hook for cart
import { ShoppingCart, Star } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams(); // 2. Get the ID from the URL
  const { addToCart } = useCart(); // 3. Get the function
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="bg-white p-8 rounded-3xl">
        <img src={product.image} alt={product.title} className="w-full h-96 object-contain" />
      </div>
      <div className="space-y-6">
        <h1 className="text-4xl font-black">{product.title}</h1>
        <p className="text-slate-600 text-lg">{product.description}</p>
        <p className="text-4xl font-black text-blue-600">${product.price}</p>
        
        {/* The Action Button */}
        <button 
          onClick={() => addToCart(product)}
          className="w-full md:w-auto bg-slate-900 text-white px-12 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-blue-600 transition"
        >
          <ShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;