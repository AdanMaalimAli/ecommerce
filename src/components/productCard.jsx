import { ShoppingCart, Star } from 'lucide-react';
import React from 'react';
// 1. IMPORT the hook (Make sure the path to your context is correct!)
import { useCart } from '../context/CartContext'; 

const ProductCard = ({ product }) => {
  // 2. INITIALIZE the function from context
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white border border-slate-200 rounded-xl p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Container */}
      <div className="aspect-square overflow-hidden rounded-lg bg-slate-100 mb-4">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-contain mix-blend-multiply p-4 transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{product.category}</p>
        <h3 className="font-bold text-slate-800 line-clamp-1">{product.title}</h3>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-black text-slate-900">${product.price}</span>
          <div className="flex items-center text-yellow-500 text-sm">
            <Star size={16} fill="currentColor" />
            <span className="ml-1 text-slate-600">({product.rating.rate})</span>
          </div>
        </div>

        {/* 3. ATTACH the onClick handler */}
        <button 
          onClick={() => addToCart(product)}
          className="w-full mt-4 bg-slate-900 text-white py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors hover:bg-blue-600 active:scale-95"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;