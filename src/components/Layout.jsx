import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* The Navbar stays at the top on every page */}
      <Navbar />

      {/* The main content area changes based on the URL */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet /> 
      </main>

      {/* A simple footer that stays at the bottom */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} ViteStore. Built with React & Tailwind.
        </div>
      </footer>
    </div>
  );
};

export default Layout;