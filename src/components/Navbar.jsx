import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  // Active style helper
  const navClass = ({ isActive }) => 
    isActive ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1" : "text-slate-600 hover:text-blue-600 transition";

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-blue-600">VITE<span className="text-black">STORE</span></Link>

        {/* Updated Links */}
        <div className="hidden md:flex gap-8">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/products" className={navClass}>Products</NavLink>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2">
            <ShoppingBag size={24} />
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;