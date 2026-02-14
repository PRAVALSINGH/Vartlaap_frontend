'use client';
import Image from 'next/image'; // Next.js Image component import karein
import { useState } from 'react';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [modal, setModal] = useState({ open: false, mode: 'login' });

  return (
    <>
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo and Name Section */}
          <div className="flex items-center">
  <div className="relative h-14 w-48">
    <Image 
      src="/logo.png" 
      alt="Vaartlaap Logo"
      fill
      className="object-contain object-left scale-150 transform origin-left mix-blend-darken contrast-125" 
      /* mix-blend-darken light areas (squares) ko hide kar dega */
      priority
    />
  </div>
</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 text-sm font-semibold text-slate-600 uppercase tracking-wide">
              <a href="#features" className="hover:text-indigo-600 transition">Features</a>
              <a href="#security" className="hover:text-indigo-600 transition">Security</a>
              <a href="#about" className="hover:text-indigo-600 transition">About Us</a>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setModal({ open: true, mode: 'login' })} 
                className="text-sm font-bold text-slate-700 hover:text-indigo-600 transition"
              >
                Login
              </button>
              <button 
                onClick={() => setModal({ open: true, mode: 'register' })} 
                className="text-sm font-bold bg-indigo-600 text-white px-6 py-2.5 rounded-full hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition active:scale-95"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Modal logic */}
      {modal.open && (
        <AuthModal 
          mode={modal.mode} 
          setMode={(m) => setModal({...modal, mode: m})} 
          close={() => setModal({ ...modal, open: false })} 
        />
      )}
    </>
  );
}