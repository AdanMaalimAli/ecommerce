import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { Trash2, Plus, ShoppingBag, ChevronLeft } from 'lucide-react'; // 2. Import Arrow Icon

const Cart = () => {
  const { cart, removeFromCart, addToCart, cartCount } = useCart();
  const navigate = useNavigate(); // 3. Initialize the navigate function

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 space-y-6">
        <div className="inline-flex p-6 bg-slate-100 rounded-full text-slate-400">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <button 
          onClick={() => navigate(-1)} // Go back even if empty
          className="text-blue-600 font-bold hover:underline flex items-center gap-2 mx-auto"
        >
          <ChevronLeft size={20} /> Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* 4. The Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="group flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-6"
      >
        <div className="p-2 bg-slate-100 rounded-full group-hover:bg-blue-50 transition-colors">
          <ChevronLeft size={20} />
        </div>
        <span className="font-semibold">Back</span>
      </button>

      <h1 className="text-3xl font-black mb-8">Your Cart ({cartCount})</h1>
      
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
            <div className="flex-grow">
              <h3 className="font-bold text-slate-800 line-clamp-1">{item.title}</h3>
              <p className="text-blue-600 font-bold">${item.price}</p>
            </div>
            
            <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-lg">
              {/* Minus Logic: You could add a decrease function in Context later */}
              <button className="p-1 hover:bg-white rounded transition shadow-sm"><Plus size={16} className="rotate-45" /></button>
              <span className="font-bold w-4 text-center">{item.quantity}</span>
              <button onClick={() => addToCart(item)} className="p-1 hover:bg-white rounded transition shadow-sm"><Plus size={16} /></button>
            </div>

            <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
              <Trash2 size={20} />
            </button>
          </div>
        ))}

        <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Subtotal</span>
            <span className="text-2xl font-black text-slate-900">${subtotal.toFixed(2)}</span>
          </div>
          <button className="w-full mt-6 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-[0.98]">
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;