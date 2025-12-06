// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Gunakan Link/Navigate agar SPA
import { useAuth } from '../context/AuthContext'; // 1. Import AuthContext
import logo from '../assets/logo/logo.png';
import Sidebar from './Sidebar';

function Navbar() {
  const { user } = useAuth(); // 2. Ambil status user
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
          : 'bg-white/80 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center p-2">
          
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="text-slate-700 hover:text-amber-600 transition-colors p-2 hover:bg-amber-50 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link to="/" className="flex items-center cursor-pointer group">
              <img 
                src={logo}
                alt="Logo" 
                className="h-15 w-auto transform group-hover:scale-110 transition-transform"
              />
            </Link>
          </div>
          
          {/* Right Side */}
          <div className="flex gap-4 items-center">
            
            {/* Search Bar (Hidden on Mobile) */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search wiki..."
                className="w-64 pl-10 pr-4 py-2.5 rounded-full border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all bg-white"
              />
              <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {/* 3. LOGIKA KONDISIONAL AUTH */}
            {user ? (
              // === TAMPILAN JIKA SUDAH LOGIN (PROFILE ICON) ===
              <Link to="/dashboard" className="flex items-center gap-2 group cursor-pointer">
                <div className="text-right hidden sm:block">
                  {/* Menampilkan email/nama user secara singkat */}
                  <p className="text-xs text-slate-500 font-medium">Welcome,</p>
                  <p className="text-sm font-bold text-slate-800 group-hover:text-amber-600 transition-colors">
                    {user.email?.split('@')[0]}
                  </p>
                </div>
                
                {/* Avatar Circle */}
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 p-[2px] shadow-md group-hover:shadow-lg transition-all transform group-hover:scale-105">
                  <div className="h-full w-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    {/* Menggunakan inisial nama sebagai avatar */}
                    <img 
                      src={`https://ui-avatars.com/api/?name=${user.email}&background=fff&color=d97706&bold=true`} 
                      alt="Profile" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            ) : (
              // === TAMPILAN JIKA BELUM LOGIN (TOMBOL LOGIN & REGISTER) ===
              <>
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-linear-to-r from-amber-500 to-amber-600 text-white px-6 py-2.5 rounded-full hover:from-amber-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg transform hover:scale-105 font-semibold"
                >
                  Login
                </button>

                <button 
                  onClick={() => navigate('/register')}
                  className="bg-white text-amber-600 border-2 border-amber-600 px-6 py-2.5 rounded-full hover:bg-amber-50 transition-all shadow-md hover:shadow-lg transform hover:scale-105 font-semibold hidden md:block"
                >
                  Register
                </button>
              </>
            )}

          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-6 pb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search wiki..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 bg-white"
            />
            <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;