import React, { useState, useEffect } from 'react';
import ProductCard from '../components/productCard';
import SignupModal from '../components/SignupModal';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // We only fetch 4 products for the "Featured" section on Home
    fetch('https://fakestoreapi.com/products?limit=4')
      .then(res => res.json())
      .then(data => setFeatured(data));
  }, []);

  return (
    <div className="space-y-20 pb-20">
      <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* 1. HERO SECTION */}
      <section className="relative h-[500px] rounded-3xl overflow-hidden bg-slate-900 flex items-center px-8 md:px-20 text-white">
        <div className="z-10 max-w-2xl space-y-6">
          <h1 className="text-5xl md:text-7xl font-black leading-tight">The Future of <span className="text-blue-500">Shopping</span> is Here.</h1>
          <p className="text-slate-400 text-lg">Experience lightning-fast browsing and premium products curated just for you.</p>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold transition flex items-center gap-2"
            >
              Get Started <ArrowRight size={20} />
            </button>
          </div>
        </div>
        {/* Abstract Background Shape */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent" />
      </section>

      {/* 2. TRUST MARKERS (Teaches Layout & Icons) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Truck /></div>
          <div><h3 className="font-bold">Fast Delivery</h3><p className="text-sm text-slate-500">Within 24 hours</p></div>
        </div>
        <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg"><Shield /></div>
          <div><h3 className="font-bold">Secure Payment</h3><p className="text-sm text-slate-500">100% Protected</p></div>
        </div>
        <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg"><Zap /></div>
          <div><h3 className="font-bold">Quality First</h3><p className="text-sm text-slate-500">Handpicked items</p></div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black">Featured Products</h2>
            <p className="text-slate-500">The most popular items this week.</p>
          </div>
          <Link to="/products" className="text-blue-600 font-bold hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
};


export default Home;